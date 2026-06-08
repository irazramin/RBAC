import type { RequestHandler } from "express";

import {
  createRole,
  deleteRole,
  getRoleById,
  listRoles,
  updateRole,
} from "../services/roles.service.js";

export const listRolesHandler: RequestHandler = async (_req, res, next) => {
  try {
    const data = await listRoles();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getRoleHandler: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const role = await getRoleById(id);

    if (!role) {
      res.status(404).json({ success: false, message: "Role not found" });
      return;
    }

    res.json({ success: true, data: role });
  } catch (error) {
    next(error);
  }
};

export const createRoleHandler: RequestHandler = async (req, res, next) => {
  try {
    const data = await createRole(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateRoleHandler: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const data = await updateRole(id, req.body);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deleteRoleHandler: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params as { id: string };
    await deleteRole(id);
    res.json({ success: true, message: "Role deleted" });
  } catch (error) {
    next(error);
  }
};
