import { Container, Row, Col } from 'react-bootstrap';
import './style.css';
import { COMPANY_NAME } from '../../../../config';

const WelcomeText = () => {
    return ( 
        <Container className='text-center mt-5'>
            <Row className='fs-1 justify-content-center text-center'>
                <Col className="col-auto">Приветствуем на сайте</Col>
                <Col className=' col-auto text-success'>{COMPANY_NAME}</Col>
            </Row>
            <div className="welcome-text mt-3">
                <p className='fs-5'>
                    Добро пожаловать в наш отель!
                </p>
                <p className='fs-5'>
                Мы рады приветствовать вас в уютном уголке комфорта и гостеприимства. Наш отель - это не просто место для ночлега, это ваш временный дом вдали от дома, где каждая деталь заботливо продумана для вашего удобства.
                </p>
                <p className='fs-5'>
                Насладитесь неповторимой атмосферой спокойствия и расслабления, наслаждайтесь высоким уровнем сервиса и внимания к вашим потребностям. Мы стремимся сделать ваше пребывание у нас незабываемым и приятным, чтобы каждый момент пребывания вы запомнили с улыбкой на лице.
                </p>
                <p className='fs-5'>
                Откройте для себя наши уютные номера, разнообразные развлечения и вкуснейшие блюда нашего ресторана. Пускай ваше пребывание в нашем отеле станет частью вашей незабываемой истории.
                </p>
                <p className='fs-5'>
                    Добро пожаловать в наш мир гостеприимства!
                </p>
            </div>
        </Container>
     );
}
 
export default WelcomeText;