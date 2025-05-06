import React, { useState } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CLink,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CPopover,
  CRow,
  CTooltip,
} from '@coreui/react'
import { DocsExample } from 'src/components'
const Modals = () => {
  return (


    <CRow>
    <CCol xs={12}>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>All Customers</strong>
        </CCardHeader>
        <CCardBody>
          <div className="container">
            <h1>All Customers</h1>
            <table>
              <thead>
                <tr>
                  <th>User Id</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td><img src="assets/images/avatars/image.jpg" alt="Profile 1" /></td>
                  <td>Sally Quinn</td>
                  <td>eebsworth2m@sbwire.com</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td><img src="path/to/image2.jpg" alt="Profile 2" /></td>
                  <td>Margaret Bowers</td>
                  <td>kocervy0@thetimes.co.uk</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td><img src="path/to/image3.jpg" alt="Profile 3" /></td>
                  <td>Minnie Roy</td>
                  <td>edienh0@163.com</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td><img src="path/to/image4.jpg" alt="Profile 4" /></td>
                  <td>Ralph Leonard</td>
                  <td>dfalloons@jfeng.com</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td><img src="path/to/image5.jpg" alt="Profile 5" /></td>
                  <td>Annie Martin</td>
                  <td>sganderton2@suttocitta.it</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td><img src="path/to/default.jpg" alt="Profile 6" /></td>
                  <td>Adeline Day</td>
                  <td>hnisius4@gnu.org</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td><img src="path/to/default.jpg" alt="Profile 7" /></td>
                  <td>Lora Jackson</td>
                  <td>ghoneywood5@narod.ru</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td><img src="path/to/default.jpg" alt="Profile 8" /></td>
                  <td>Rodney Sharp</td>
                  <td>dcrossman3@google.co.jp</td>
                </tr>
              </tbody>
            </table>
            <div className="pagination">
              <a href="#">&laquo;</a>
              <a href="#" className="active">1</a>
              <a href="#">2</a>
              <a href="#">3</a>
              <a href="#">4</a>
              <a href="#">5</a>
              <a href="#">...</a>
              <a href="#">10</a>
              <a href="#">&raquo;</a>
            </div>
          </div>
        </CCardBody>
      </CCard>
    </CCol>
  </CRow>
  )
}

export default Modals
