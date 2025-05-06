import React from 'react';
    import { CCard, CCardBody, CCol, CCardHeader, CRow } from '@coreui/react';
    import {
      CChartBar,
      CChartDoughnut,
      CChartLine,
      CChartPie,
      CChartPolarArea,
      CChartRadar,
    } from '@coreui/react-chartjs';
    import { DocsCallout } from 'src/components';
    
    const Shipping = () => {
      const random = () => Math.round(Math.random() * 100);
    
      return (
        <CRow>
          <CCol xs={12}>
            <h1>Shipping</h1>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <label>Start Date</label>
                <input type="date" />
              </div>
              <div>
                <label>End Date</label>
                <input type="date" />
              </div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <button>Copy</button>
              <button>CSV</button>
              <button>Excel</button>
              <button>PDF</button>
              <button>Print</button>
            </div>
            <div>
              <label>Entries</label>
              <select>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
            <table>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Date</th>
                  <th>Product Id</th>
                  <th>Phone no.</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>20/05/2024</td>
                  <td>12345</td>
                  <td>8785439045</td>
                  <td>shubham@gmail.com</td>
                  <td>Delhi Delhi Delhi</td>
                  <td>Delhi</td>
                </tr>
              </tbody>
            </table>
            <div style={{ marginTop: '20px' }}>
              <button>1</button>
              <button>2</button>
              <button>3</button>
              <button>4</button>
              <button>5</button>
              <button>...</button>
              <button>10</button>
            </div>
          </CCol>
        </CRow>
      );
    };
    
    export default Shipping;
    
 
    