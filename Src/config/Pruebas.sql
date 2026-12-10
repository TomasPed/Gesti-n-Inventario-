-- Active: 1794439081807@@127.0.0.1@5432
select producto.nombre_producto, categoria.nombre as categoria
from producto
inner join categoria
on producto.id_categoria = categoria.id_categoria;