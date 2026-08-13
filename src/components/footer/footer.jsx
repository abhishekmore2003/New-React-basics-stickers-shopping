import './footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import { faFire } from '@fortawesome/free-solid-svg-icons';
import { faCircleCheck } from '@fortawesome/free-regular-svg-icons';

export default function Footer(){
    return(
        <footer className='footer'>
            <p className='footer-p'>
                © 2026 Tech@Paper | Be Consistent   
                <FontAwesomeIcon icon={faClock}/> 
                <FontAwesomeIcon icon={faFire}/> 
                <FontAwesomeIcon icon={faCircleCheck}/> 
            </p>
        </footer>
    )
}