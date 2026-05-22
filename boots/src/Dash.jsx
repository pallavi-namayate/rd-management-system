import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { UserContext } from "./AuthContext";
import axios from "axios";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

export default function Dashboard() {
  const { user } = useContext(UserContext);
  const [bal, setBal] = useState(0);
  const [data, setPass] = useState([]);
  const [ttlc, setCdt] = useState(0);
  const [ttld, setDebit] = useState(0);

  const Getbal = () => {
    axios
      .get(
        "https://codingshika.com/APP/EXP/opbal_list.php?uid=" + user.id
      )
      .then((res) => {
        setBal(res.data.posts.post[0].OPBAL);
      });
  };

  const pass = () => {
    axios
      .get(
        "https://codingshika.com/APP/EXP/transaction_list.php?uid=" + user.id
      )
      .then((res) => {
        const transactions = res?.data?.posts?.post || [];

        setPass(transactions);

        const totalc = transactions.reduce(
          (sum, item) => sum + Number(item.CREDIT || 0),
          0
        );
        setCdt(totalc);

        const totald = transactions.reduce(
          (sum, item) => sum + Number(item.DEBIT || 0),
          0
        );
        setDebit(totald);
      })
      .catch(() => {
        setPass([]);
        setCdt(0);
        setDebit(0);
      });
  };

  const [show, setShow] = useState(false);
  const [crd, setCrd] = useState(0);
  const [dat, setDate] = useState("");
  const [not, setNote] = useState("");

  const creadit = () => {
    axios
      .post(
        `https://codingshika.com/APP/EXP/insert_credit.php?date=${dat}&note=${not}&credit=${crd}&uid=${user.id}`
      )
      .then(() => {
        alert("Credit Successful");
        setShow(false);
        pass();
        Getbal();
      });
  };

  const [shown, setShown] = useState(false);
  const [dbt, setDbt] = useState(0);
  const [dt, setDt] = useState("");
  const [noted, setNot] = useState("");

  const debit = () => {
    axios
      .post(
        `https://codingshika.com/APP/EXP/insert_debit.php?date=${dt}&note=${noted}&debit=${dbt}&uid=${user.id}`
      )
      .then(() => {
        alert("Debit Successful");
        setShown(false);
        pass();
        Getbal();
      });
  };

  useEffect(() => {
    pass();
    Getbal();
  }, []);

  return (
    <Container
      fluid
      className="py-5 px-4"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#1f1c2c,#928dab,#0f2027,#203a43,#2c5364)",
        color: "white",
      }}
    >
      <h1 className="text-center fw-bold mb-5">
      </h1>

      <Row className="g-4 mb-4">
        {/* Balance */}
        <Col md={4}>
          <Card
            className="p-4 text-center"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <h4>💳 Available Balance</h4>
            <h1 className="fw-bold text-warning">₹{bal}</h1>
          </Card>
        </Col>

        {/* Credit */}
        <Col md={4}>
          <Card
            className="p-4 text-center"
            style={{
              background:
                "linear-gradient(135deg,#00c9ff,#92fe9d)",
              borderRadius: "20px",
            }}
          >
            <h4>💰 Credit</h4>
            <h1>₹{ttlc}</h1>
            <Button
              variant="dark"
              className="mt-2 rounded-pill"
              onClick={() => setShow(true)}
            >
              Add Credit
            </Button>
          </Card>
        </Col>

        {/* Debit */}
        <Col md={4}>
          <Card
            className="p-4 text-center"
            style={{
              background:
                "linear-gradient(135deg,#ff758c,#ff7eb3)",
              borderRadius: "20px",
            }}
          >
            <h4>🏧 Debit</h4>
            <h1>₹{ttld}</h1>
            <Button
              variant="dark"
              className="mt-2 rounded-pill"
              onClick={() => setShown(true)}
            >
              Add Debit
            </Button>
          </Card>
        </Col>
      </Row>

      {/* Table */}
      <Card
        className="p-3"
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
        }}
      >
        <h3 className="mb-3">📊 Transactions</h3>
        <Table striped hover responsive variant="dark">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Note</th>
              <th>Debit</th>
              <th>Credit</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.T_ID}>
                <td>{item.T_ID}</td>
                <td>{item.DATE}</td>
                <td>{item.NOTE}</td>
                <td className="text-danger">{item.DEBIT}</td>
                <td className="text-success">{item.CREDIT}</td>
                <td>{item.CLBAL}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      {/* Credit Modal */}
      <Modal show={show} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Credit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Control
              type="number"
              placeholder="Amount"
              className="mb-2"
              onChange={(e) => setCrd(e.target.value)}
            />
            <Form.Control
              type="date"
              className="mb-2"
              onChange={(e) => setDate(e.target.value)}
            />
            <Form.Control
              type="text"
              placeholder="Note"
              onChange={(e) => setNote(e.target.value)}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShow(false)}>Close</Button>
          <Button variant="success" onClick={creadit}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Debit Modal */}
      <Modal show={shown} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Debit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Control
              type="number"
              placeholder="Amount"
              className="mb-2"
              onChange={(e) => setDbt(e.target.value)}
            />
            <Form.Control
              type="date"
              className="mb-2"
              onChange={(e) => setDt(e.target.value)}
            />
            <Form.Control
              type="text"
              placeholder="Note"
              onChange={(e) => setNot(e.target.value)}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShown(false)}>Close</Button>
          <Button variant="danger" onClick={debit}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}