import "./style.css";
import React, { useState, useEffect } from "react";
import { storage, API_BASE_URL } from "../../config"
import { Container, Col, Row, Table, Button } from 'react-bootstrap';
import { format } from 'date-fns';

function RequestsPage() {
    const [requests, setRequests] = useState(null);

    const fetchRequests = async () => {
        const url = API_BASE_URL + "request/account/" + storage.getItem("id");
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                }
            });
            const responseData = await response.json();
            setRequests(responseData);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchRequests();
    }, []);

    const onDelete = async (id) => {
        const url = API_BASE_URL + "request/" + id;
        try {
            const response = await fetch(url, {
                method: "DELETE",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                }
            });

            const responseData = await response.json();

            if (!responseData.keyword) {
                await fetchRequests();

            }
            else if (responseData.keyword === "ID") {
                alert("Произошла непредвиденная ошибка");
                console.error(responseData.message);
            }
        } catch (error) {
            console.error(error);
        }
    }

    const renderRequests = (request, index) => {
        const value = (
            <tr key={request._id}>
                <td>{index + 1}</td>
                <td>{request.item.name}</td>
                <td>
                    {request.item.price + " руб./д."}
                </td>
                <td>
                    {format(new Date(request.dateStart), 'dd.MM.yyyy')}
                </td>
                <td>
                    {format(new Date(request.dateEnd), 'dd.MM.yyyy')}
                </td>
                <td>
                    <Button className='btn-danger' onClick={() => { onDelete(request._id) }}>Отменить</Button>
                </td>
            </tr>
        );

        return value;
    }

    return (
        <Container className="mt-3">
            <Row className="justify-content-start">
                <Col className="col-auto">
                    <p className="fs-2 fw-bold">Заявки на бронь:</p>
                </Col>
            </Row>
            <Row>
                {!!requests && requests.length !== 0 ? (
                    <Table striped bordered hover className="mt-3">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Название</th>
                                <th>Цена</th>
                                <th>Дата начала брони</th>
                                <th>Дата окончания брони</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map((request, index) => renderRequests(request, index))}
                        </tbody>
                    </Table>) :
                    (
                        <Row className="justify-content-center">
                            <Col className="col-auto">
                                <p className='fs-3 mt-3'>Список пуст</p>
                            </Col>
                        </Row>
                    )}
            </Row>
        </Container>
    );
}

export default RequestsPage;