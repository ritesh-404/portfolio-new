// The songs on the radio. Add a file to "songs and posters", then add it here.
import pie from "../assets/songs and posters/American Pie.mp3";
import pieCover from "../assets/songs and posters/cover-img.png";
import photograph from "../assets/songs and posters/Ed Sheeran - Photograph.mp3";
import photographCover from "../assets/songs and posters/photograph-song-cover.webp";
import affair from "../assets/songs and posters/Family Affair.mp3";
import affairCover from "../assets/songs and posters/Family Affair cover.webp";
import waves from "../assets/songs and posters/Glass Animals - Heat Waves.mp3";
import wavesCover from "../assets/songs and posters/Glass Animals - Heat Waves cove.webp";
import loved from "../assets/songs and posters/she will be loved maroon.mp3";
import lovedCover from "../assets/songs and posters/she will be loved maroon cover.webp";

const songs = [
  { title: "Photograph", artist: "Ed Sheeran", src: photograph, cover: photographCover },
  { title: "Heat Waves", artist: "Glass Animals", src: waves, cover: wavesCover },
  { title: "She Will Be Loved", artist: "Maroon 5", src: loved, cover: lovedCover },
  { title: "Family Affair", artist: "Mary J. Blige", src: affair, cover: affairCover },
  { title: "American Pie", artist: "Don McLean", src: pie, cover: pieCover },
];

export default songs;
