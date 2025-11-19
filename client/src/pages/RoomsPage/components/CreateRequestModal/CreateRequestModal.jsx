import "./style.css";
import React, { useState } from 'react';
import { Row, Button, Modal } from 'react-bootstrap';
import { API_BASE_URL, storage } from "../../../../config";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

function CreateRequestModal({ itemId, onCloseModal }) {
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date(new Date().getTime() + 24 * 60 * 60 * 1000));

    const onSave = async () => {
        const url = API_BASE_URL + "request";

        try {
            await fetch(url, {
                method: "POST",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    accountId: storage.getItem('id'),
                    itemId: itemId,
                    dateStart: startDate,
                    dateEnd: endDate
                }),
            });

            alert("Заявка сохранена!");
            onCloseModal();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <Modal show={true} onHide={onCloseModal}>
            <Modal.Header closeButton>
                <Modal.Title>Выберите диапазон дат для оставления заявки</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    minDate={new Date()}
                />
                <DatePicker
                    selected={endDate}
                    onChange={(date) => setEndDate(date)}
                    minDate={startDate}
                />
                <Row className='mt-4 justify-content-center'>
                    <Button className='col-5 btn-success' onClick={onSave}>Сохранить</Button>
                </Row>
            </Modal.Body>
        </Modal>
    );
}

export default CreateRequestModal;