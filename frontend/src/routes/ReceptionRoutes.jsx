import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../layouts/Layout';
import {
  ReceptionDashboard,
  AdminDashboard,
  HRDashboard,
  PatientDashboard,
  Departments,
  OTPatientDetails,
  AddStaff,
  IPDAdmission,
  AdmittedPatientDetails,
  IPDForm,
  DoctorPannel,
  AddNewDoctor,
  NewOpd,
  ManageOpd,
  OTMain,
  PatientAppointment,
  Ward,
  Inventory,
  BillList,
  MedicineList,
  PrescriptionManagement,
  StockManagement,
  Calendar,
  DoctorDetails,
} from '../pages/reception/ReceptionPages';
import DeletedAppointmentsPage from '../components/ui/DeletedAppointmentsPage';

const ReceptionRoutes = () => {
  return (
    <Routes>
      {/* Dashboard Routes */}
      <Route path="/" element={<Layout><ReceptionDashboard /></Layout>} />
      <Route path="/receptiondashboard" element={<Layout><ReceptionDashboard /></Layout>} />
      <Route path="/hr-dashboard" element={<Layout><HRDashboard /></Layout>} />
      <Route path="/patient-dashboard" element={<Layout><PatientDashboard /></Layout>} />
      <Route path="/admin-dashboard" element={<Layout><AdminDashboard /></Layout>} />

      {/* HR Routes */}
      <Route path="/departments" element={<Layout><Departments /></Layout>} />
      <Route path="/staff" element={<Layout><AddStaff /></Layout>} />

      {/* Doctor Routes */}
      <Route path="/doctors" element={<Layout><DoctorPannel /></Layout>} />
      <Route path="/add-doctor" element={<Layout><AddNewDoctor mode="create" /></Layout>} />
      <Route path="/edit-doctor/:doctorId" element={<Layout><AddNewDoctor mode="edit" /></Layout>} />
      <Route path="/doctor-details/:doctorId" element={<Layout><DoctorDetails /></Layout>} />

      {/* Ward Management */}
      <Route path="/ward-management" element={<Layout><Ward /></Layout>} />

      {/* IPD Routes */}
      <Route path="/ipd">
        <Route path="ssp" element={<Layout><IPDForm /></Layout>} />
        <Route path="private" element={<Layout><IPDForm /></Layout>} />
        <Route path="Admitted" element={<Layout><IPDAdmission /></Layout>} />
      </Route>
      <Route path="/patient-details/:mrno" element={<Layout><AdmittedPatientDetails /></Layout>} />

      {/* OPD Routes */}
      <Route path="/opd">
        <Route path="newopd" element={<Layout><NewOpd mode="create" /></Layout>} />
        <Route path="edit/:patientMRNo" element={<Layout><NewOpd mode="edit" /></Layout>} />
        <Route path="manage" element={<Layout><ManageOpd /></Layout>} />
      </Route>

      {/* Appointment Routes */}
      <Route path="/patient-appointment" element={<Layout><PatientAppointment /></Layout>} />
      <Route 
        path="/appointment/patient-appointment/deleted" 
        element={<Layout><DeletedAppointmentsPage /></Layout>} 
      />

      {/* OT Routes */}
      <Route path="/OTMain" element={<Layout><OTMain /></Layout>} />
      <Route path="/OTPatientDetails/:mrno" element={<Layout><OTPatientDetails /></Layout>} />

      {/* Inventory Routes */}
      <Route path="/inventory" element={<Layout><Inventory /></Layout>} />

      {/* Accounts Routes */}
      <Route path="/account/bill-list" element={<Layout><BillList /></Layout>} />

      {/* Pharmacy Routes */}
      <Route path="/Med-list" element={<Layout><MedicineList /></Layout>} />
      <Route path="/prescription-management" element={<Layout><PrescriptionManagement /></Layout>} />
      <Route path="/stock-management" element={<Layout><StockManagement /></Layout>} />

      {/* Calendar Route */}
      <Route path="/calendar" element={<Layout><Calendar /></Layout>} />
    </Routes>
  );
};

export default ReceptionRoutes;