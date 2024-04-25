const db = require("./db");
const dbQueries = require("./dbQueries");


async function saveForm(form) {
    const { createBy,projectId, id, name } = form;
    try {
        await db.query(
            dbQueries.INSERT_FORM,
            [createBy, projectId, id, name]
        );

        return { success: true };
    } catch (error) {
        console.error("Error saving prototype:", error);
        return { success: false, error: error?.message };
    }
}

async function deleteForm(id) {
    try {
        await db.query(
            dbQueries.DELETE_FORM,
            [id]
        );

        return { success: true };
    } catch (error) {
        console.error("Error saving prototype:", error);
        return { success: false, error: error?.message };
    }
}

async function updateForm(form) {
    const { id, name } = form;
    try {
        await db.query(
            dbQueries.UPDATE_FORM,
            [name,id]
        );

        return { success: true };
    } catch (error) {
        console.error("Error update form:", error);
        return { success: false, error: error?.message };
    }
}



module.exports = {
    saveForm,
    deleteForm,
    updateForm
};