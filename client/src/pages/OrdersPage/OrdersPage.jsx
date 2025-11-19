import "./style.css";
import React, { useState, useEffect } from "react";
import { format } from 'date-fns';
import { API_BASE_URL, storage } from "../../config";
import { Table, Col, Row, Form, Button } from "react-bootstrap";
import Splitter from "../../components/Splitter/Splitter";
import CommentModal from "./components/CommentModal/CommentModal";

function OrdersView() {
    const [showActive, setShowActive] = useState(true);
    const [showDone, setShowDone] = useState(true);

    const [orders, setOrders] = useState(null);

    const [selectedItemId, setSelectedItemId] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        const url = API_BASE_URL + "order/account/" + storage.getItem('id');
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                }
            });
            const responseData = await response.json();
            setOrders(responseData);
        } catch (error) {
            console.error(error);
        }
    }

    const onComment = (itemId) => {
        setSelectedItemId(itemId);
    }

    const renderOrder = (item, index) => {
        if (!item.isDone && !showActive)
            return <></>;

        if (item.isDone && !showDone)
            return <></>;

        return (
            <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.item.name}</td>
                <td>
                    {format(new Date(item.dateStart), 'dd.MM.yyyy')}
                </td>
                <td>
                    {format(new Date(item.dateEnd), 'dd.MM.yyyy')}
                </td>
                <td>
                    {getCredentials(item.profile.firstname, item.profile.surname, item.profile.lastname)}
                </td>
                <td>
                    {!!item.profile.telephone ? item.profile.telephone : "Скрыт"}
                </td>
                <td>
                    {!!item.isDone ? (<p>Завершено</p>) : (<p>Активно</p>)}
                </td>
                <td>
                    {!!item.isDone && (<Button className='btn-success' onClick={() => { onComment(item.item._id) }}>Отзыв</Button>)}
                </td>
            </tr>
        )
    }

    const getCredentials = (firstname, surname, lastname) => {
        if (!firstname && !surname && !lastname)
            return "Не указан";

        return (!surname ? "" : surname + " ") + (!firstname ? "" : firstname[0] + ".") + (!lastname ? "" : lastname[0] + ".");
    }

    return (
        <div className="mt-3">
            <Row className="justify-content-between ms-1 me-1">
                <Col className="col-4">
                    <p className="fs-2 fw-bold">Записи о брони:</p>
                </Col>
                <Col className="col-3">
                    <Form.Check type="checkbox" checked={showActive} onChange={() => { setShowActive(!showActive) }} label="Активные" />
                    <Form.Check type="checkbox" checked={showDone} onChange={() => { setShowDone(!showDone) }} label="Завершенные" />
                </Col>
            </Row>
            <Splitter />
            <Row className="ms-1 me-1">
                {(!orders || orders.length === 0) && (
                    <p className="fs-2 fw-bold text-center">
                        Список записей пуст
                    </p>
                )}

                {!!orders && orders.length !== 0 && (
                    <Table striped bordered hover className="mt-3">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Название</th>
                                <th>Дата начала брони</th>
                                <th>Дата окончания брони</th>
                                <th>Клиент</th>
                                <th>Телефон</th>
                                <th>Статус</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order, index) => renderOrder(order, index))}
                        </tbody>
                    </Table>
                )}
            </Row>

            {(!!selectedItemId) && (<CommentModal itemId={selectedItemId} onCloseModal={() => { setSelectedItemId(null); }} />)}
        </div>
    );
}

export default OrdersView;