
const errorHandler = (err, req, res, next) => {
    // If custom status is not provided, use 500
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        message: err.message || 'Internal Server Error',
        success: false
    })
}

module.exports = errorHandler ;
