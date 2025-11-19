import "./style.css";
import React, { useState, useEffect } from 'react';
import { Row, Col, FloatingLabel, Form, Button, Modal, Image } from 'react-bootstrap';
import { API_BASE_URL, storage } from '../../config';
import { format } from 'date-fns';

function ItemCardModal({ item, onCloseModal, isNew, isOwn, onRequest }) {
    const [name, setName] = useState("");
    const [categoryId, setCategoryId] = useState(null);
    const [cost, setCost] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    const [file, setFile] = useState(null);

    const [categories, setCategories] = useState(null);
    const [comments, setComments] = useState(null);

    const [isNameInvalid, setNameInvalid] = useState(false);
    const [nameLabel, setNameLabel] = useState("Название");

    const [isCategoryInvalid, setCategoryInvalid] = useState(false);
    const [categoryLabel, setCategoryLabel] = useState("Категория");

    const [isCostInvalid, setCostInvalid] = useState(false);
    const [costLabel, setCostLabel] = useState("Стоимость в сутки");

    const [isDescriptionInvalid, setDescriptionInvalid] = useState(false);
    const [descriptionLabel, setDescriptionLabel] = useState("Описание");

    const [isImageInvalid, setImageInvalid] = useState(false);
    const [imageLabel, setImageLabel] = useState("Изображение");

    const getCredentials = (firstname, surname, lastname) => {
        if (!firstname && !surname && !lastname)
            return "Скрыт";

        return (!surname ? "" : surname + " ") + (!firstname ? "" : firstname[0] + ".") + (!lastname ? "" : lastname[0] + ".");
    }

    const fetchCategories = async () => {
        const url = API_BASE_URL + "category";
        try {
            const response = await fetch(url);
            const responseData = await response.json();
            setCategories(responseData);
        } catch (error) {
            console.error(error);
        }
    }

    const fetchComments = async (id) => {
        const url = API_BASE_URL + "comment/item/" + id;
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                }
            });
            const responseData = await response.json();
            setComments(responseData);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchCategories();

        if(!isOwn){
            fetchComments(item._id);
        }

        if (!!item) {
            setName(item.name);
            setCategoryId(item.categoryId);
            setCost(item.price);
            setDescription(item.description);
            setImage(API_BASE_URL + "img/" + item.imagePath);
        }
    }, [item]);

    const onChangeImage = (e) => {
        const targetFile = e.target.files[0];
        setFile(targetFile);
        if (targetFile) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(targetFile);
        }
    };

    const onUploadImage = async () => {
        const formData = new FormData();

        formData.append('image', file);

        try {
            const response = await fetch(API_BASE_URL + "img", {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`
                },
                body: formData,
            });

            const responseData = await response.json();

            console.log(responseData);
            if (!responseData.keyword) {
                return responseData.message;
            }
            else if (responseData.keyword === "FILE") {
                alert("Произошла ошибка!");
                console.error(responseData.message);
                return null;
            }
        } catch (error) {
            console.error('Ошибка при отправке запроса:', error);
        }
    }

    const onCreate = async () => {
        const url = API_BASE_URL + "item";
        let img = image;
        if (!!file) {
            img = await onUploadImage();
            if (!img)
                return;
        }
        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: name,
                    price: cost,
                    description: description,
                    imagePath: img,
                    categoryId: categoryId
                }),
            });

            const responseData = await response.json();

            if (!responseData.keyword) {
                onCloseModal();
            }
            else if (responseData.keyword === "CATEGORY_ID") {
                alert("Произошла ошибка!");
                console.error(responseData.message);
            }
        } catch (error) {
            console.error(error);
        }
    }

    const onUpdate = async () => {
        const url = API_BASE_URL + "item";
        let img = image;
        if (!!file) {
            img = await onUploadImage();
            if (!img)
                return;
        }

        try {
            const response = await fetch(url, {
                method: "PUT",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: item._id,
                    name: name,
                    price: cost,
                    description: description,
                    imagePath: img,
                    categoryId: categoryId
                }),
            });
            const responseData = await response.json();

            if (!responseData.keyword) {
                onCloseModal();
            }
            else if (responseData.keyword === "CATEGORY_ID") {
                alert("Произошла ошибка!");
                console.error(responseData.message);
            }
            else if (responseData.keyword === "ID") {
                alert("Произошла ошибка!");
                console.error(responseData.message);
            }

        } catch (error) {
            console.error(error);
        }
    }

    const isImage = (file) => {
        return file.toString().startsWith('data:image/');
    };

    function isDouble(value) {
        return /^\d+(\.\d+)?$/.test(value);
    }

    const onSave = async () => {
        let isInvalid = name.length === 0 || cost.toString().length === 0 || description.length === 0;

        setNameInvalid(name.length === 0);
        setNameLabel(name.length === 0 ? "Заполните поле!" : "Название");

        setCostInvalid(cost.toString().length === 0);
        setCostLabel(cost.toString().length === 0 ? "Заполните поле!" : "Стоимость в сутки");

        setDescriptionInvalid(description.length === 0);
        setDescriptionLabel(description.length === 0 ? "Заполните поле!" : "Описание");

        if (isInvalid)
            return;

        isInvalid = !!file && file.length !== 0 && !isImage(image);
        setImageInvalid(isInvalid);
        setImageLabel(isInvalid ? "Выберите изображение!" : "Изображение");

        if (isInvalid)
            return;

        isInvalid = !categoryId;

        setCategoryInvalid(isInvalid);
        setCategoryLabel(isInvalid ? "Заполните поле!" : "Категория");

        if (isInvalid)
            return;

        isInvalid = !isDouble(cost);

        setCostInvalid(isInvalid);
        setCostLabel(isInvalid ? "Некорректный ввод!" : "Категория");

        if (isInvalid)
            return;

        await (isNew ? onCreate() : onUpdate());
    }

    const onDelete = async () => {
        const url = API_BASE_URL + "item/" + item._id;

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
                onCloseModal();
            }
            else if (responseData.keyword === "ID") {
                alert("Произошла ошибка!");
                console.error(responseData.message);
            }

        } catch (error) {
            console.error(error);
        }
    }

    const renderByOwn = () => {
        if (!isOwn)
            return (
                <Modal show="true" onHide={onCloseModal}>
                    <Modal.Header closeButton>
                        <Modal.Title>{name + " (" + item.category.name + ")"}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Row className="justify-content-center">
                            <Col className="col-auto">
                                <Image src={image} style={{ width: '460px', height: '200px' }} alt="Изображение"/>
                            </Col>
                        </Row>
                        <Row className="mt-5 ms-2 fs-5">
                            Стоимость в сутки: {cost.toString() + " pyб./д."}
                        </Row>
                        <Row className="mt-5 ms-2">
                            Описание: {description}
                        </Row>
                        <Row className='mt-4 justify-content-start'>
                            <Button className='col-auto btn-success ms-3' onClick={onRequest} disabled={storage.getItem("role") === "ADMIN"}>Составить заявку на бронь</Button>
                        </Row>
                        <Row className="mt-3 ms-2 fs-5">
                            Отзывы:
                        </Row>
                        {!!comments && comments.length !== 0 ? (
                            <Row style={{height : "20vh", overflowY: "auto"}}>
                                {comments.map((comment, index) => (
                                    <Row className="justify-content-start ms-3 mt-2 mb-1">
                                    <Col className='col-auto border border-black rounded-4'>
                                        <Row className='justify-content-between'>
                                            <Col>
                                                <p className="fs-5 fw-bold">{getCredentials(comment.profile.firstname, comment.profile.surname, comment.profile.lastname)}</p>
                                            </Col>
                                            <Col className='col-auto'>
                                                <p>{format(new Date(comment.date), 'dd.MM.yyyy')}</p>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <p style={{ whiteSpace: 'pre-line' }}>{comment.text}</p>
                                        </Row>
                                    </Col>
                                </Row>
                                ))}
                            </Row>
                        ) : (
                            <Row className="mt-3 ms-2 fs-5">
                                Пока нет ни одного отзыва
                            </Row>
                        )}
                    </Modal.Body>
                </Modal>
            )

        return (
            <Modal show="true" onHide={onCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>{isNew ? "Добавление" : "Изменение"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Row className="justify-content-center">
                        <Col className="col-auto">
                            <Image src={image} style={{ width: '460px', height: '200px' }} alt="Изображение" />
                        </Col>
                    </Row>
                    <Row className="mt-5">
                        <FloatingLabel controlId="floatingImage" isInvalid={isImageInvalid} label={imageLabel}>
                            <Form.Control isInvalid={isImageInvalid} type="file" onChange={onChangeImage} />
                        </FloatingLabel>
                    </Row>
                    <Row className="mt-3">
                        <FloatingLabel controlId="floatingName" isInvalid={isNameInvalid} label={nameLabel}>
                            <Form.Control isInvalid={isNameInvalid} value={name} type="text" onChange={(e) => setName(e.target.value)} />
                        </FloatingLabel>
                    </Row>
                    <Row className="mt-3">
                        <FloatingLabel controlId="floatingCategory" isInvalid={isCategoryInvalid} label={categoryLabel}>
                            <Form.Select isInvalid={isCategoryInvalid} onChange={(e) => setCategoryId(e.target.value)}>
                                <option value={null}>Выберите категорию</option>
                                {!!categories && categories.length !== 0 && categories.map((category, index) => (
                                    <option key={index} value={category._id} selected={category._id === categoryId}>
                                        {category.name}
                                    </option>
                                ))}
                            </Form.Select>
                        </FloatingLabel>
                    </Row>
                    <Row className="mt-3">
                        <FloatingLabel controlId="floatingCost" isInvalid={isCostInvalid} label={costLabel}>
                            <Form.Control isInvalid={isCostInvalid} value={cost} type="text" onChange={(e) => setCost(e.target.value)} />
                        </FloatingLabel>
                    </Row>
                    <Row className="mt-3">
                        <FloatingLabel controlId="floatingDescription" isInvalid={isDescriptionInvalid} label={descriptionLabel}>
                            <Form.Control isInvalid={isDescriptionInvalid} as="textarea" rows={11} placeholder="description" value={description} onChange={(e) => setDescription(e.target.value)} />
                        </FloatingLabel>
                    </Row>
                    <Row className='mt-4 justify-content-start'>
                        <Button className='col-auto btn-success ms-3' onClick={onSave}>Сохранить</Button>
                        {!isNew && (<Button className='col-auto btn-danger ms-3' onClick={onDelete}>Удалить</Button>)}
                    </Row>
                </Modal.Body>
            </Modal>
        )
    }

    return renderByOwn();
}

export default ItemCardModal;