import './Modal.css'
type Props ={
    sendInvites: () => void,
}

function Modal({sendInvites}: Props) {
    return (
        <div className='modal'>
          <h3>Приглашения отправлены!</h3>
            <button onClick={sendInvites}>Закрыть</button>
        </div>
    );
}

export default Modal;