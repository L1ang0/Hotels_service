import "./style.css";
import React, { useState } from 'react';
import { Row, FloatingLabel, Form, Button, Modal } from 'react-bootstrap';
import { API_BASE_URL, storage } from "../../../../config";

function CommentModal({ itemId, onCloseModal }) {
    const [comment, setComment] = useState("");

    const [isCommentInvalid, setCommentInvalid] = useState(false);
    const [commentLabel, setCommentLabel] = useState("Отзыв");

    const onSave = async () => {
        let isInvalid = comment.length === 0;

        setCommentInvalid(isInvalid);
        setCommentLabel(isInvalid ? "Заполните поле!" : "Отзыв");

        if (isInvalid)
            return;

        const url = API_BASE_URL + "comment";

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
                    text: comment
                }),
            });

            alert("Отзыв сохранен!");
            onCloseModal();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <Modal show="true" onHide={onCloseModal}>
            <Modal.Header closeButton>
                <Modal.Title>Напишите небольшой текст о впечатлениях от товара</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <FloatingLabel controlId="floatingName" isInvalid={isCommentInvalid} label={commentLabel}>
                    <Form.Control as="textarea" isInvalid={isCommentInvalid} style={{minHeight: "10rem", maxHeight: "16rem"}} placeholder="comment" value={comment} onChange={(e) => setComment(e.target.value)} />
                </FloatingLabel>
                <Row className='mt-4 justify-content-center'>
                    <Button className='col-5 btn-success' onClick={onSave}>Сохранить</Button>
                </Row>
            </Modal.Body>
        </Modal>
    );
}

export default CommentModal;