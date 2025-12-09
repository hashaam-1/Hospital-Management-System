import React from 'react';
import { Routes, Route } from "react-router-dom";
import Layout from '../layouts/Layout';
import { 
  AdminDashboard, 
  AdminPaitient, 
  AddNew,
  DoctorPanel,
  AddNewDoctor,
  LabTests,
  LabResults
} from "../pages/admin/AdminPages";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/admin">
        <Route 
          path="dashboard" 
          element={
            <Layout>
              <AdminDashboard />
            </Layout>
          } 
        />
        <Route 
          path="patients" 
          element={
            <Layout>
              <AdminPaitient />
            </Layout>
          } 
        />
        <Route 
          path="patients/add" 
          element={
            <Layout>
              <AddNew />
            </Layout>
          } 
        />
        <Route 
          path="doctor/panel" 
          element={
            <Layout>
              <DoctorPanel />
            </Layout>
          } 
        />
        <Route 
          path="doctor/add" 
          element={
            <Layout>
              <AddNewDoctor />
            </Layout>
          } 
        />
        <Route 
          path="lab/tests" 
          element={
            <Layout>
              <LabTests />
            </Layout>
          } 
        />
        <Route 
          path="lab/results" 
          element={
            <Layout>
              <LabResults />
            </Layout>
          } 
        />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;