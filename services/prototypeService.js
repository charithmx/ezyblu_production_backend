const db = require("./db");
const dbQueries = require("./dbQueries");

async function saveProtoType(protoType) {
    const { id,projectId, formList, name } = protoType;
    try {
        const values = formList.slice(1, -1).map(form => [form.name,id, name, projectId]);
        if (values.length > 0) {
            await db.query(
                dbQueries.INSERT_PROTOTYPE,
                [values]
            );
        }
        return { success: true };
    } catch (error) {
        console.error("Error saving prototype:", error);
        return { success: false, error: error?.message };
    }
}

module.exports = {
    saveProtoType
};