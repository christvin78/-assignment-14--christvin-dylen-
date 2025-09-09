"use client";
import { Form, Input, Button, Select, message } from "antd";

export default function Page() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Form Data:", values);
    message.success("Registration successful!");
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
    message.error("Please check the form again.");
  };

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "50px auto",
        padding: "30px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Extracurricular Registration Form
      </h2>

      <Form
        form={form}
        name="extracurricular-form"
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        {/* Student Name */}
        <Form.Item
          label="Student Name"
          name="studentName"
          rules={[{ required: true, message: "Please input student name!" }]}
        >
          <Input placeholder="Enter your name" />
        </Form.Item>

        {/* Grade */}
        <Form.Item
          label="Grade"
          name="grade"
          rules={[{ required: true, message: "Please select your grade!" }]}
        >
          <Select placeholder="Select your grade">
            <Select.Option value="X">X</Select.Option>
            <Select.Option value="XI">XI</Select.Option>
            <Select.Option value="XII">XII</Select.Option>
          </Select>
        </Form.Item>

        {/* Extracurricular Activity */}
        <Form.Item
          label="Extracurricular Activity"
          name="activity"
          rules={[
            { required: true, message: "Please select an extracurricular activity!" },
          ]}
        >
          <Select placeholder="Select activity">
            <Select.Option value="Basketball">Basketball</Select.Option>
            <Select.Option value="Futsal">Futsal</Select.Option>
            <Select.Option value="Music">Music</Select.Option>
            <Select.Option value="Flag Raising Team">Flag Raising Team</Select.Option>
          </Select>
        </Form.Item>

        {/* Reason for Joining */}
        <Form.Item
          label="Reason for Joining"
          name="reason"
          rules={[
            { required: true, message: "Please input your reason!" },
            { min: 10, message: "Reason must be at least 10 characters." },
          ]}
        >
          <Input.TextArea rows={4} placeholder="Write your reason here..." />
        </Form.Item>

        {/* Submit Button */}
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
