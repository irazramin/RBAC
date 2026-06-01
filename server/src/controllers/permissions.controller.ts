import type { RequestHandler } from "express";

import {
  createPermission,
  deletePermission,
  getPermissionById,
  listPermissions,
  updatePermission,
} from "../services/permissions.service.js";

export const listPermissionsHandler: RequestHandler = async (_req, res, next) => {
  try {
    const data = await listPermissions();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getPermissionHandler: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const permission = await getPermissionById(id);

    if (!permission) {
      res.status(404).json({ success: false, message: "Permission not found" });
      return;
    }

    res.json({ success: true, data: permission });
  } catch (error) {
    next(error);
  }
};

export const createPermissionHandler: RequestHandler = async (req, res, next) => {
  try {
    const data = await createPermission(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updatePermissionHandler: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const data = await updatePermission(id, req.body);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deletePermissionHandler: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params as { id: string };
    await deletePermission(id);
    res.json({ success: true, message: "Permission deleted" });
  } catch (error) {
    next(error);
  }
};
