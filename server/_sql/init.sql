
DROP TABLE IF EXISTS items;
CREATE TABLE items (
  id SERIAL NOT NULL ,
  title varchar(255) NOT NULL,
  description text NOT NULL,
  updated varchar(255) DEFAULT NULL,
  PRIMARY KEY (id)
);

INSERT INTO items (id, title, description, updated) VALUES
(1,	'database/sql',	'Рассказать про базы данных',	'rvasily'),
(2,	'memcache',	'Рассказать про мемкеш с примером использования',	NULL);

DROP TABLE IF EXISTS users;
CREATE TABLE users (
  id SERIAL NOT NULL ,
  login varchar(255) NOT NULL,
  password varchar(255) NOT NULL,
  email varchar(255) NOT NULL,
  info text NOT NULL,
  updated varchar(255) DEFAULT NULL,
  PRIMARY KEY (id)
);

INSERT INTO users (id, login, password, email, info, updated) VALUES
(1,	'admin',	'123456',	'admin@example.com',	'none',	NULL);


DROP TABLE IF EXISTS articles;
CREATE TABLE articles (
  id SERIAL NOT NULL ,
  title varchar(255) NOT NULL,
  path_to_md varchar(255) NOT NULL,

  PRIMARY KEY (id)
);

INSERT INTO articles (id, title, path_to_md) VALUES
(1,	'Обход_графа',	'./markdown/Обход_графа.md'),
(2,	'Обход_графа2',	'./markdown/Обход_графа.md');
