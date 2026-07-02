DROP TABLE IF EXISTS peliculas_generos, favoritos, peliculas, usuarios, generos CASCADE;

CREATE TABLE usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    password_hash VARCHAR(250) NOT NULL,
    rol VARCHAR(50) NOT NULL DEFAULT 'user' CHECK (rol IN ('user', 'admin'))
);

CREATE TABLE peliculas (
  id_pelicula SERIAL PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  imagen VARCHAR(250) NOT NULL,
  anio INT NOT NULL,
  director VARCHAR(100) NOT NULL,
  duracion INT NOT NULL,
  codigo_pelicula VARCHAR(200) NOT NULL DEFAULT 'not set'
);

CREATE TABLE generos (
  id_genero SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE peliculas_generos (
  id_pelicula_genero SERIAL PRIMARY KEY,
  id_pelicula INT NOT NULL,
  id_genero INT NOT NULL,
  CONSTRAINT fk_peliculas_genero
    FOREIGN KEY (id_genero) REFERENCES generos(id_genero) ON DELETE CASCADE,
  CONSTRAINT fk_peliculas_link 
    FOREIGN KEY (id_pelicula) REFERENCES peliculas(id_pelicula) ON DELETE CASCADE
);

CREATE TABLE favoritos (
  id_favorito SERIAL PRIMARY KEY,
  id_usuario INT NOT NULL,
  id_pelicula INT NOT NULL,
  CONSTRAINT fk_usuarios_pelicula
    FOREIGN KEY (id_pelicula) REFERENCES peliculas(id_pelicula) ON DELETE CASCADE,
  CONSTRAINT fk_usuarios_favorito 
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

INSERT INTO peliculas(titulo, imagen, anio, director, duracion)
VALUES
('The Shawshank Redemption', 'https://www.imdb.com/title/tt0111161/', 1994, 'Frank Darabont', 142),
('The Godfather', 'https://www.imdb.com/title/tt0068646/', 1972, 'Francis Ford Coppola', 175),
('Inception', 'https://www.imdb.com/title/tt1375666/', 2010, 'Christopher Nolan', 148),
('Parasite', 'https://www.imdb.com/title/tt6751668/', 2019, 'Bong Joon Ho', 132),
('Interstellar', 'https://www.imdb.com/title/tt0816692/', 2014, 'Christopher Nolan', 169);

INSERT INTO generos(nombre)
VALUES
('Action'), ('Adventure'), ('Animation'), ('Biography'), ('Comedy'),
('Crime'), ('Documentary'), ('Drama'), ('Family'), ('Fantasy'),
('History'), ('Horror'), ('Music'), ('Musical'), ('Mystery'),
('Romance'), ('Sci-Fi'), ('Sport'), ('Thriller'), ('War'), ('Western');

INSERT INTO peliculas_generos(id_pelicula, id_genero)
VALUES
(1, 8), (2, 6), (2, 8), (3, 1), (3, 2), (3, 17);
