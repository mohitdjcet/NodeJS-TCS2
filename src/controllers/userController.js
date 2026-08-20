import { ObjectId } from "mongodb";
import { getDB } from "../config/db.js";

export const getUser = async (req, res) => {
  try {
    const db = getDB();
    const users = await db.collection("users").find().toArray();
    res.json({
      sucess: true,
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }
};

export const createUser = async (req, res) => {
  try {
    const db = getDB();
    const user = req.body;
    const result = await db.collection("users").insertOne(user);

    res.json(result)
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const user = await db.collection("users").findOne({
        _id: new ObjectId(id)
    })
    res.json(user)
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const updateData = req.body;
    const result = await db.collection("users").updateOne(
        {_id: new ObjectId(id)},
        {$set: updateData}
    )
    res.json(result)
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const result = await db.collection("users").deleteOne({
        _id:new ObjectId(id)
    })
    res.json(result)
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }
};


