// 🔽 COPY START HERE : SuccessModal.jsx
import React from "react";
import { Modal, Button } from "react-bootstrap";

export default function SuccessModal({ show, onClose }) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Body className="text-center">
        <h4 className="text-success">Student Saved Successfully ✅</h4>
        <Button variant="success" className="mt-3" onClick={onClose}>
          OK
        </Button>
      </Modal.Body>
    </Modal>
  );
}
// 🔼 COPY END HERE
