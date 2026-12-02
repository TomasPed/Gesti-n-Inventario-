select producto.nombre_producto, categoria.nombre as categoria  
from producto
inner join categoria 
on producto.id_categoria = categoria.id_categoria;