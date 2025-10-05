
const db = require('../config/db');
const { handleSuccess, handleServerError } = require('../utils/responseHandler');

const getAllCategories = async (req, res) => {
    try{
        const [categories] = await db.pool.execute(`
            SELECT * FROM categories `);
            handleSuccess(res, categories);
        } catch (error) {
            handleServerError(res, error)
        }
};
module.exports= {getAllCategories};