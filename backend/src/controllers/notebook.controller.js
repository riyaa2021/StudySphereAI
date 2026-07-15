const {asyncHandler} =
  require("../utils/asyncHandler");

const ApiResponse =
  require("../utils/ApiResponse");

const notebookService =
  require("../services/notebook.service");

const createNotebook =
  asyncHandler(
    async (req, res) => {

      const notebook =
        await notebookService
          .createNotebook(
            req.body,
            req.user._id
          );

      res.status(201).json(
        new ApiResponse(
          201,
          "Notebook created successfully",
          notebook
        )
      );

    }
  );

const getAllNotebooks =
  asyncHandler(
    async (req, res) => {

      const notebooks =
        await notebookService
          .getAllNotebooks(
            req.user._id
          );

      res.status(200).json(
        new ApiResponse(
          200,
          "Notebooks fetched successfully",
          notebooks
        )
      );

    }
  );

const getNotebookById =
  asyncHandler(
    async (req, res) => {

      const notebook =
        await notebookService
          .getNotebookById(
            req.params.id,
            req.user._id
          );

      res.status(200).json(
        new ApiResponse(
          200,
          "Notebook fetched successfully",
          notebook
        )
      );

    }
  );

const updateNotebook =
  asyncHandler(
    async (req, res) => {

      const notebook =
        await notebookService
          .updateNotebook(
            req.params.id,
            req.body,
            req.user._id
          );

      res.status(200).json(
        new ApiResponse(
          200,
          "Notebook updated successfully",
          notebook
        )
      );

    }
  );

const deleteNotebook =
  asyncHandler(
    async (req, res) => {

      await notebookService
        .deleteNotebook(
          req.params.id,
          req.user._id
        );

      res.status(200).json(
        new ApiResponse(
          200,
          "Notebook deleted successfully"
        )
      );

    }
  );

module.exports = {
  createNotebook,
  getAllNotebooks,
  getNotebookById,
  updateNotebook,
  deleteNotebook
}

