import { Card, Row, Col, Form, DatePicker, Button, Typography, InputNumber } from 'antd';
import { addDays } from 'date-fns';
import { useEffect, useState } from 'react';

type FieldType = {
  date?: Date;
  days?: number;
};

function App() {
  const [result, setResult] = useState<string>('');

  useEffect(() => {
  }, [result]);

  const onFinish = (values: FieldType) => {
    if (values.date && values.days) {
      const resultDate = addDays(new Date(values.date), values.days);
      setResult(`${resultDate.toLocaleDateString()}`);
    }
  };

  return (
    <Row justify="center" align="middle" style={{ height: '100vh' }}>
      <Col>
        <Card title="Calculadora de Dias" size="default">
          <Form name="calculator" onFinish={onFinish} layout="vertical">
            <Row gutter={[16, 16]}>
              <Col span={24}>
                <Form.Item<FieldType>
                  label="Data"
                  name="date"
                  rules={[{ required: true, message: 'Selecione uma data' }]}
                >
                  <DatePicker
                    format="DD/MM/YYYY"
                    allowClear
                    style={{ width: '100%', height: '40px' }}
                    placeholder="Selecione uma data..."
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item<FieldType>
                  label="Dias"
                  name="days"
                  rules={[{ required: true, message: 'Digite a quantidade de dias' }]}
                >
                  <InputNumber
                    style={{ width: '100%', height: '40px' }}
                    placeholder="Digite a quantidade de dias..."
                    min={0}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={null}>
                  <Button type="primary" htmlType="submit" block>
                    Calcular
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </Form>
          <Row justify="center" align="middle">
            <Col span={24}>
              {result ? (
                <Typography.Text strong>
                  A data calculada é: {result}
                </Typography.Text>
              ) : null}
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
}

export default App;
