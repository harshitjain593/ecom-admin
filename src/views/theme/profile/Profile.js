
import React, { useState, useEffect, useRef } from 'react';
// import '../../../scss/duplicateprofile.scss'; // Updated CSS file
import { userReport,updateStatus } from '../../../action/report';
import * as XLSX from 'xlsx';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useReactToPrint } from 'react-to-print';
import Pagination from '../../pagination/pagination';
import { CButton } from '@coreui/react';
export default function Profile() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPages,setTotalPages]=useState(0);
  const [totalUser,setTotalUser]=useState(0)
  const [query, setQuery] = useState({
    page: 1,
    search: '',
    fromDate: '',
    toDate: '',
    entries: 10,
  });
  const [selectedUser, setSelectedUser] = useState(null);
  const componentRef = useRef();

  useEffect(() => {
    fetchUserData(query);
  }, [query]);

  const fetchUserData = async (query) => {
    try {
      
      setLoading(true); 
      const data = await userReport(query);
      if (data && data.code === 1) {
        setUserData(data.result.users);
        setTotalPages(data.result.totalPages)
        setTotalUser(data.result.totalUsers)

      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (event) => {
    setQuery({ ...query, search: event.target.value });
  };

  const handleFromDateChange = (event) => {
    setQuery({ ...query, fromDate: event.target.value });
  };

  const handleToDateChange = (event) => {
    setQuery({ ...query, toDate: event.target.value });
  };



  const handleEntriesChange = (event) => {
    setQuery({ ...query, entries: parseInt(event.target.value, 10), page: 1 });
  };

  const handlePageChange = (page) => {
    setQuery({ ...query, page });
  };

  const resetFilters = () => {
    setQuery({
      page: 1,
      search: '',
      fromDate: '',
      toDate: '',
      entries: 10,
    });
  };

  const openPopup = (user) => {
    setSelectedUser(user);
  };

  const closePopup = () => {
    setSelectedUser(null);
  };
  const toggleStatus = async (userId, currentStatus) => {
    debugger
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    const data = await updateStatus(userId, newStatus);
    if (data) {
      fetchUserData(query);
    }
  };
  
  
  const handleCopy = () => {
    const table = document.querySelector('.table-responsive table');
    if (!table) return;

    let rows = Array.from(table.rows);
    let tableText = rows.map(row =>
      Array.from(row.cells)
        .map(cell => cell.innerText)
        .join('\t')
    ).join('\n');

    if (navigator.clipboard) {
      navigator.clipboard.writeText(tableText)
        .then(() => {
          console.log('Table copied to clipboard successfully.');
          alert('Table copied to clipboard successfully.');
        })
        .catch(err => {
          console.error('Failed to copy table:', err);
          alert('Failed to copy table. Please try again.');
        });
    } else {
      console.error('Clipboard API not supported.');
      alert('Clipboard API not supported. Unable to copy table.');
    }
  };

  const handleCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "Date,CIN,Name,Phone no.,Email,State,City,Country,Address,GST Number,GST Holder Name\n" +
      userData.map(user => {
        const {
          createdAt,
          CIN_Number,
          name,
          mobile,
          email,
          state,
          city,
          country,
          billing_address,
          gstNumber,
          gstHolderName
        } = user;

        const formattedDate = new Date(createdAt).toLocaleDateString();
        const formattedAddress = `${billing_address} ${state} ${city} ${country}`;

        const csvRow = [
          formattedDate,
          CIN_Number,
          name,
          mobile,
          email,
          state,
          city,
          country,
          formattedAddress,
          gstNumber,
          gstHolderName
        ];

        return csvRow.map(field => `"${field.replace(/"/g, '""')}"`).join(',');
      }).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "user_data.csv");
    document.body.appendChild(link);
    link.click();
  };

  const handlePDF = () => {
    const table = document.querySelector('.table-responsive');
    if (!table) return;

    html2canvas(table, {
      scale: 2,
      useCORS: true 
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height] 
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save('user_data.pdf');
    });
  };

  const handleExcel = () => {
    const columns = [
      { header: 'S.No', key: 'sno' },
      { header: 'Date', key: 'date' },
      { header: 'CIN', key: 'cin' },
      { header: 'Name', key: 'name' },
      { header: 'Phone no.', key: 'phone' },
      { header: 'Email', key: 'email' },
      { header: 'State', key: 'state' },
      { header: 'City', key: 'city' },
      { header: 'Country', key: 'country' },
      { header: 'Address', key: 'address' },
      { header: 'Other Address', key: 'otherAddress' },
      { header: 'GST Number', key: 'gstNumber' },
      { header: 'GST Holder Name', key: 'gstHolderName' },
    ];

    const sheetData = userData.map((user, index) => ({
      sno: index + 1,
      date: new Date(user.createdAt).toLocaleDateString(),
      cin: user.CIN_Number,
      name: user.name,
      phone: user.mobile,
      email: user.email,
      state: user.state,
      city: user.city,
      country: user.country,
      address: `${user.billing_address} ${user.state} ${user.city} ${user.district} ${user.pinCode} ${user.country}`,
      otherAddress: user.shipping_address.map(address =>
        `${address.street}, ${address.city}, ${address.state}, ${address.country}`
      ).join('; '),
      gstNumber: user.gstNumber,
      gstHolderName: user.gstHolderName,
    }));

    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(sheetData, { header: columns.map(col => col.key) });

    worksheet['!cols'] = columns.map(col => ({ wpx: 100 }));
    XLSX.utils.book_append_sheet(workbook, worksheet, 'User Data');
    XLSX.writeFile(workbook, 'user_data.xlsx');
  };

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'User Data',
    onAfterPrint: () => alert('Print success!'),
  });

  return (
    <div >
      <h2>User Details</h2> 
      <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light border rounded">
  <div className="button-group d-flex align-items-center mb-3 mb-md-0">
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handleCopy}>COPY</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handleCSV}>CSV</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handleExcel}>EXCEL</button>
    <button className="btn btn-outline-primary me-2 mb-2" onClick={handlePDF}>PDF</button>
    <button className="btn btn-outline-primary mb-2" onClick={handlePrint}>PRINT</button>
  </div>

  <div className="d-flex align-items-center mb-3 mb-md-0 flex-wrap">
    <div className="me-3">
      {/* <label className="form-label me-2">From:</label> */}
      <input
        type="date"
        className="form-control"
        value={query.fromDate}
        onChange={handleFromDateChange}
        max={query.toDate}
      />
    </div>
    <div className="me-3">
      {/* <label className="form-label me-2">To:</label> */}
      <input
        type="date"
        className="form-control"
        value={query.toDate}
        onChange={handleToDateChange}
        min={query.fromDate}
      />
    </div>
    <div className="me-3">
      {/* <label className="form-label me-2">Search:</label> */}
      <input
        type="text"
        className="form-control"
        placeholder="Search"
        value={query.search}
        onChange={handleSearch}
        // style={{ borderRadius: '10px' }}
      />
    </div>
    <div className="me-3">
      <CButton color="secondary" className="reset-button"
       onClick={resetFilters}>
        Reset
      </CButton>
    </div>
  </div>
</div>
      <div className="table-responsive">
  
     
       <table id="example" class="table table-striped w-100">
      <thead>
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>CIN</th>
              <th>Name</th>
              <th>Phone no.</th>
              <th>Email</th>
              <th>State</th>
              <th>City</th>
              <th>Country</th>
              <th>Detail</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
          {userData.length === 0 ? (
    <tr>
      <td colSpan="15" className="text-center">
        No data found
      </td>
    </tr>
  ) : (
            userData.map((user, index) => (
              <tr key={index}>
                <td>{(query.page - 1) * 10 + index + 1}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>{user.CIN_Number}</td>
                <td>{user.name}</td>
                <td>{user.mobile}</td>
                <td>{user.email}</td>
                <td>{user.state}</td>
                <td>{user.city}</td>
                <td>{user.country}</td>
        
                <td onClick={() => openPopup(user)}>&#128065;</td>
                <td>
  <button className="btn btn-sm btn-toggle" onClick={() => toggleStatus(user._id, user.active)}>
    {user.active}
  </button>
</td>


              </tr>
            )))}
          </tbody>
        </table>
      </div>

   




      <div className="pagination-info d-flex" style={{justifyContent:'space-between'}}>
        <div className="entries-info d-flex">
          <strong>Showing {query.page === 1 ? 1 : (query.page - 1) * query.entries + 1} to {Math.min(query.page * query.entries, totalUser)} of {totalUser} entries</strong>
        </div>
        <div className="entries-info d-flex">
          <span>Show</span>
          <select value={query.entries} onChange={handleEntriesChange}>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          {/* <span>entries</span> */}
  
        </div>
      </div>

       <Pagination
        currentPage={query.page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
         {selectedUser && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">User Details</h5>
                <button type="button" className="btn-close" onClick={closePopup}></button>
              </div>
              <div className="modal-body">
                <p><strong>Date:</strong> {new Date(selectedUser.createdAt).toLocaleDateString()}</p>
                <p><strong>CIN:</strong> {selectedUser.CIN_Number}</p>
                <p><strong>Name:</strong> {selectedUser.name}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Phone:</strong> {selectedUser.mobile}</p>
                <p><strong>State:</strong> {selectedUser.state}</p>
                <p><strong>City:</strong> {selectedUser.city}</p>
                <p><strong>Country:</strong> {selectedUser.country}</p>
                <p><strong>Billing Address:</strong> {selectedUser.billing_address}</p>
                <p><strong>GST Number:</strong> {selectedUser.gstNumber}</p>
                <p><strong>GST Holder Name:</strong> {selectedUser.gstHolderName}</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closePopup}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
        
      );
}

