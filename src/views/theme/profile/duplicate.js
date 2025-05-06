
import React, { useState, useEffect, useRef } from 'react';
import '../../../scss/duplicateprofile.scss'; // Updated CSS file
import { userReport } from '../../../action/report';
import * as XLSX from 'xlsx';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useReactToPrint } from 'react-to-print';

export default function Profile() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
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

  // const handleFromDateChange = (event) => {
  //   setQuery({ ...query, fromDate: event.target.value });
  // };

  // const handleToDateChange = (event) => {
  //   setQuery({ ...query, toDate: event.target.value });
  // };
  const handleFromDateChange = (event) => {
    const fromDate = event.target.value;
    if (query.toDate && new Date(fromDate) > new Date(query.toDate)) {
      setDateError(true);
    } else {
      setDateError(false);
      setQuery({ ...query , fromDate : event.target.value});
    }
  };

  const handleToDateChange = (event) => {
    const toDate = event.target.value;
    if (query.fromDate && new Date(toDate) < new Date(query.fromDate)) {
      setDateError(true);
    } else {
      setDateError(false);
      setQuery({ ...query, toDate: event.target.value });
    }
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
      scale: 2, // Increase scale for better quality
      useCORS: true // To handle cross-origin issues
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape', // Landscape orientation for wider content
        unit: 'px',
        format: [canvas.width, canvas.height] // Set format to canvas size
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
      <h2 style={{fontSize:'2.125rem',fontWeight:'600',lineHeight:'1.2' }}>User Details</h2> 
      <div className=" d-flex justify-content-between align-items-center flex-wrap">
        
      <div className="button-group">
          <button className="btn action small" onClick={handleCopy}>COPY</button>
          <button className="btn action small" onClick={handleCSV}>CSV</button>
          <button className="btn action small" onClick={handleExcel}>EXCEL</button>
          <button className="btn action small" onClick={handlePDF}>PDF</button>
          <button className="btn action small" onClick={handlePrint}>PRINT</button>
        </div>
       
        <div className="date-range d-flex m-30">
        <label className="m-30" style={{ marginRight: '23px' }}>
            <input
              type="date"
              className="form-control date-input"
              value={query.fromDate}
              onChange={handleFromDateChange}
              max={query.toDate}
            />
          </label>
          <label className='m-30'>
            <input
              type="date"
              className="form-control date-input"
              value={query.toDate}
              onChange={handleToDateChange}
              min={query.fromDate}
            />
          </label>
        </div>
        <div className="search-group d-flex "  style={{ padding: '0px 0px', width: '100px' }}>
   <input
   
    type="text"
    className="form-control"
   
    placeholder="Search"
    value={query.search}
    onChange={handleSearch}
    style={{ borderRadius: '10px',marginTop:'' }} 
  />
</div>
        <div>
      
        <button className="btn btn-secondary btn-custom" onClick={resetFilters}
        style={{marginBottom:'3px' }}>
        Reset
        </button>
    
        </div>
      </div>
     
      <div className="table-responsive">
  
     
        <table className="table">
          <thead class='dark'>
            <tr>
              <th style={{ fontSize:'1.125rem'}}>S.No</th>
              <th style={{ fontSize:'1.125rem'}} >Date</th>
            
              <th  style={{ fontSize:'1.125rem'}}  >CIN</th>

              <th  style={{ fontSize:'1.125rem'}} >Name</th>
              <th  style={{ fontSize:'1.125rem'}} >Profile Image</th>
              <th  style={{ fontSize:'1.125rem'}} >Phone no.</th>
              <th  style={{ fontSize:'1.125rem'}} >Email</th>
              <th  style={{ fontSize:'1.125rem'}} >State</th>
              < th  style={{ fontSize:'1.125rem'}} >City</th>
              <th  style={{ fontSize:'1.125rem'}} >Country</th>
              <th  style={{ fontSize:'1.125rem'}} >Address</th>
              <th  style={{ fontSize:'1.125rem'}} >Other Address</th>
              <th  style={{ fontSize:'1.125rem'}} >GST Holder Name</th>
              <th  style={{ fontSize:'1.125rem'}} >GST Number</th>
              <th  style={{ fontSize:'1.125rem'}} >Status</th>
            </tr>
          </thead>
          <tbody>
            {userData.map((user, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>{user.CIN_Number}</td>
                <td>{user.name}</td>
                <td></td>
                <td>{user.mobile}</td>
                <td>{user.email}</td>
                <td>{user.state}</td>
                <td>{user.city}</td>
                <td>{user.country}</td>
                <td>
                  {user.billing_address && user.state && user.city && user.district && user.pinCode && user.country ? (
                    <div>
                      <p>{`${user.billing_address} ${user.state} ${user.city} ${user.district} ${user.pinCode} ${user.country}`}</p>
                    </div>
                  ) : (
                    <p style={{width:'max-content'}}>Address not complete</p>
                  )}
                </td>
                <td onClick={() => openPopup(user)}>&#128065;</td>
                <td>{user.gstHolderName}</td>
                <td>{user.gstNumber}</td>
                <td></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

   




      <div className="pagination-info d-flex" style={{justifyContent:'space-between'}}>
        <div className="entries-info d-flex">
          <strong>Showing {query.page === 1 ? 1 : (query.page - 1) * query.entries + 1} to {Math.min(query.page * query.entries, userData.length)} of {userData.length} entries</strong>
        </div>
        <div className="entries-info d-flex">
          <span>Show</span>
          <select value={query.entries} onChange={handleEntriesChange}>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span>entries</span>
  
        </div>
      </div>
      <div className="pagination" style={{marginTop:'0px'}}>
        <button className="page-link" onClick={() => handlePageChange(query.page - 1)} disabled={query.page === 1}>&laquo;</button>
        <button className="page-link active">{query.page}</button>
        <button className="page-link" onClick={() => handlePageChange(query.page + 1)}>&raquo;</button>
      </div>
      {selectedUser && (
        <div className="popup">
          <div className="popup-inner">
            <div className="popup-header">
           
              <h4 style={{fontWeight:'500',lineHeight:'1.2' ,color:'black',fontWeight:'600'}}>Shipping Address</h4>
            </div>
            <div className="popup-content">
              <ul  style={{alignItems:'center'}}>
                {selectedUser.shipping_address.map((address, index) => (
                  <li key={index}>
                    <p>{`${address.street}, ${address.city}, ${address.state}, ${address.country}`}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="popup-footer">
              <button className="btn btn-secondary"  onClick={closePopup}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
        
      
    //   <table id="example" class="table table-striped w-100">
    //     <thead>
    //         <tr>
    //             <th>First name</th>
    //             <th>Last name</th>
    //             <th>Position</th>
    //             <th>Office</th>
    //             <th>Age</th>
    //             <th>Start date</th>
    //             <th>Salary</th>
    //             <th>Extn.</th>
    //             <th>E-mail</th>
    //         </tr>
    //     </thead>
    //     <tbody>
    //         <tr>
    //             <td>Tiger</td>
    //             <td>Nixon</td>
    //             <td>System Architect</td>
    //             <td>Edinburgh</td>
    //             <td>61</td>
    //             <td>2011-04-25</td>
    //             <td>$320,800</td>
    //             <td>5421</td>
    //             <td>t.nixon@datatables.net</td>
    //         </tr>
            
    //     </tbody>
    // </table>
  );
}

