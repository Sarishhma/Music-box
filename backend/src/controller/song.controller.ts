import type { Request, Response } from "express";
import { createSong, deleteSong, getAllSongs } from "../service/song.service.js";
import cloudinary from "../config/cloudinary.js";

export const getSongsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const songs = await getAllSongs();

    res.json({
      songs,
    });
  } catch (error) {
    console.error("Failed to fetch songs:", error);

    res.status(500).json({
      message: "Failed to fetch songs",
    });
  }
};

export const createSongController = async (
  req: Request,
  res: Response
) => {
  try {
    const { title, artist, duration } = req.body;

    const file = req.file;

    if (!file) {
      return res.status(400).json({
        message: "Audio file is required",
      });
    }

    const uploadResult = await new Promise<any>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: "video",
          folder: "musical-box",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      stream.end(file.buffer);
    });

    const song = await createSong({
      title,
      artist,
      audioUrl: uploadResult.secure_url,
       publicId: uploadResult.public_id,
      duration: duration ? Number(duration) : undefined,
    });

    res.status(201).json({
      message: "song created successfully",
      song,
    });

  } catch (error) {
    console.error("Failed to create song:", error);

    res.status(500).json({
      message: "failed to create the song",
    });
  }
};

export const deleteSongController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const song = await deleteSong(id);

    res.json({
      message: "Song deleted successfully",
      song,
    });
  } catch (error) {
    console.error("Failed to delete song:", error);

    res.status(500).json({
      message: "Failed to delete song",
    });
  }
};