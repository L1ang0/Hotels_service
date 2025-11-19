import { Image, Button } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import './style.css';

const TopBlock = () => {
    const navigate = useNavigate();

    const goToContactPage = () => {
        navigate('/');
    };

    return ( 
        <div className="image-wrapper">
            <Image src="top_banner.jpg" className="w-100"/>
            <Button variant="light" className="position-absolute bottom-50 start-50 translate-middle-x" size="lg" onClick={goToContactPage}>
                Переночевать у нас - всегда !
            </Button>
        </div>
     );
}
 
export default TopBlock;