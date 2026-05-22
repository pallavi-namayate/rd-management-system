import React, { useState, useContext } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  // Login
  const [mo, setMob] = useState("");

  // Modal
  const [showPopup, setShowPopup] = useState(false);

  // Create Account
  const [ph, setMobile] = useState("");
  const [name, setnm] = useState("");
  const [Opn, setOp] = useState("");

  const getmob = () => {
    if (mo === "") {
      alert("Enter mobile number");
      return;
    }

    axios
      .post(
        `https://codingshika.com/APP/EXP/user_login.php?mobile=${mo}`
      )
      .then((res) => {
        if (res.data.posts.status === "200") {
          setUser({
            id: res.data.posts.id,
            uname: res.data.posts.name,
          });

          alert("Login Success ✅");
          navigate("/dashboard");
        } else {
          alert("Mobile Not Found ❌");
        }
      })
      .catch(() => {
        alert("Something went wrong");
      });
  };

  const save = () => {
    if (!name || !ph || Opn === "") {
      alert("Fill all fields");
      return;
    }

    axios
      .post(
        `https://codingshika.com/APP/EXP/add_user.php?uname=${name}&mobile=${ph}&opbal=${Opn}`
      )
      .then((res) => {
        if (res.data.posts.status === "200") {
          alert("Account Created ✅");

          setShowPopup(false);

          setnm("");
          setMobile("");
          setOp("");
        } else {
          alert("Server Error");
        }
      })
      .catch(() => {
        alert("Something went wrong");
      });
  };

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(135deg,#0f172a,#1e293b,#334155)",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "430px",
            background: "#ffffff",
            borderRadius: "25px",
            padding: "40px",
            boxShadow:
              "0 20px 50px rgba(0,0,0,.3)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "35px",
              fontWeight: "700",
              color: "#0f172a",
            }}
          >
            Login
          </h2>

          <Form.Control
            type="text"
            value={mo}
            placeholder="Enter Mobile Number"
            className="mb-4"
            style={{
              height: "55px",
              borderRadius: "14px",
            }}
            onChange={(e) =>
              setMob(e.target.value)
            }
          />

          <Button
            className="w-100"
            onClick={getmob}
            style={{
              height: "55px",
              border: "none",
              borderRadius: "14px",
              fontWeight: "600",
              background:
                "linear-gradient(90deg,#2563eb,#7c3aed)",
            }}
          >
            Login
          </Button>

          <div
            style={{
              textAlign: "center",
              marginTop: "25px",
            }}
          >
            <p
              style={{
                color: "#666",
              }}
            >
              Create new account
            </p>

            <Button
              variant="outline-dark"
              onClick={() =>
                setShowPopup(true)
              }
              style={{
                borderRadius: "30px",
                padding: "10px 24px",
              }}
            >
              Create Account
            </Button>
          </div>
        </div>
      </div>

      {/* CREATE ACCOUNT MODAL */}

      <Modal
        show={showPopup}
        centered
        onHide={() =>
          setShowPopup(false)
        }
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Create Account
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Control
            type="text"
            value={name}
            placeholder="Full Name"
            className="mb-3"
            onChange={(e) =>
              setnm(e.target.value)
            }
          />

          <Form.Control
            type="text"
            value={ph}
            placeholder="Mobile Number"
            className="mb-3"
            onChange={(e) =>
              setMobile(e.target.value)
            }
          />

          <Form.Control
            type="number"
            value={Opn}
            placeholder="Opening Balance"
            onChange={(e) =>
              setOp(e.target.value)
            }
          />
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() =>
              setShowPopup(false)
            }
          >
            Close
          </Button>

          <Button
            variant="success"
            onClick={save}
          >
            Create
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}