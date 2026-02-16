CREATE DATABASE IF NOT EXIST companydb;
USE companydb;
CREATE TABLE empleado (
  id INT(11) NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(45) DEFAULT NULL,
  salario INT(5) DEFAULT NULL,
  PRIMARY KEY (id)
);
DESCRIBE empleado;

INSERT INTO empleados VALUES
  (1, uno, 10),
  (2, dos, 20),
  (3, tres, 30),
  (4, cuatro, 40),