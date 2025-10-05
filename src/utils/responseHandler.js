
const handleSuccess = (res, message = 'Success', data = {}) => {
    return res.status(200).json ({
        success: true,
        message,
        data
    });
};

const handleServerError = ( res,error, contextMessage = 'Loi he thong') => {
    const errorMsg = error?.message || 'Unknown error';
    console.error(`${contextMessage}:`, error);
    return res.status(500).json({
        success: false,
        message:`${contextMessage}: ${error.message}`
    });
};

const handleNotFound = (res,entity = 'Data') => {
    return res.status(404).json({
        success:false,
        message:`${entity} not exist`
    });
};

const handleUnauthorized = (res,message = 'No access') => {
    return res.status(401).json({
        success:false,
        message
    });
};

const handleBadRequest = (res, message = 'Invalid request') => {
    return res.status(400).json({
        success : false,
        message
    });
};

module.exports = {
    handleBadRequest,
    handleNotFound,
    handleServerError,
    handleSuccess,
    handleUnauthorized
};