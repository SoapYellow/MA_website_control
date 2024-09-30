import Presentation from "../../pages/Presentation"


const ConfigurePresentation = () => {
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', margin: '0', padding: '0', background: '#9900FF' }}>
            <div>
                <p>[] Create new presentation (upload)</p>
                <p>[] choose existing presentation</p>
                <p>[] edit presentation</p>
                <p>[] save presentation</p>
            </div>
            <Presentation/> // OLD Presentation!
        </div>
    );
};

export default ConfigurePresentation;