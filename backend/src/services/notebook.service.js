const ApiError = require("../utils/ApiError");
const Notebook = require("../models/notebook.model");

const createNotebook = async (
  notebookData,
  userId
) => {

  const notebook =
    await Notebook.create({
      ...notebookData,
      userId,
    });

  return notebook;
};

const getAllNotebooks = async (
  userId
) => {

  return await Notebook.find({
    userId,
  }).sort({
    createdAt: -1,
  });

};

const getNotebookById = async (
  notebookId,
  userId
) => {

  const notebook =
    await Notebook.findOne({
      _id: notebookId,
      userId,
    });

  if (!notebook) {

    throw new ApiError(
      404,
      "Notebook not found"
    );

  }

  return notebook;
};

const updateNotebook = async (
  notebookId,
  updateData,
  userId
) => {

  const notebook =
    await Notebook.findOne({
      _id: notebookId,
      userId,
    });

  if (!notebook) {

    throw new ApiError(
      404,
      "Notebook not found"
    );

  }

  Object.assign(
    notebook,
    updateData
  );

  await notebook.save();

  return notebook;
};

const deleteNotebook = async (
  notebookId,
  userId
) => {

  const notebook =
    await Notebook.findOne({
      _id: notebookId,
      userId,
    });

  if (!notebook) {

    throw new ApiError(
      404,
      "Notebook not found"
    );

  }

  await notebook.deleteOne();

};

module.exports = {

 createNotebook,

 getAllNotebooks,

 getNotebookById,

 updateNotebook,

 deleteNotebook,

};