import cloudinary from "../config/cloudinary.js";
import prisma from "../lib/prisma.js";

export const getAllSongs =async()=>{
    return prisma.song.findMany({
        orderBy:{
            createAt:"desc"
        }
    })
}

interface CreateSongs{
    title:string,
    artist?:string,
    audioUrl:string,
     publicId: string;
    duration?:number
}

export const createSong= async(data:CreateSongs)=>{
    return prisma.song.create({
        data:{
            title:data.title,
            artist:data.artist,
            audioUrl:data.audioUrl,
              publicId: data.publicId,
            duration:data.duration
        }
    })
}

export const deleteSong = async (id: number) => {
  const song = await prisma.song.findUnique({
    where: {
      id,
    },
  });

  if (!song) {
    throw new Error("Song not found");
  }

  if (song.publicId) {
    await cloudinary.uploader.destroy(song.publicId, {
      resource_type: "video",
    });
  }

  return prisma.song.delete({
    where: {
      id,
    },
  });
};