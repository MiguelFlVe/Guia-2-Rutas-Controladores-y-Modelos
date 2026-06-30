# Actividad 1

## Ordena correctamente el flujo de una petición desde que el cliente hace la solicitud hasta que recibe la respuesta

## Elementos para ordenar:

* Controlador
* Cliente
* Base de datos
* Modelo
* Ruta

**Rta:**
1. Cliente hace la petición
2. El enrutador define la ruta hacia la cual se va a enviar la petición
3. El Controlador recibe la petición y determina el tipo de solicitud que se va a realizar, según el método
4. El modelo recibe el tipo de solicitud y se comunica con la Base de datos
5. La Base de datos desarrolla la solicitud y envía el resultado al modelo, de donde se envía al Controlador y, finalmente, se envía la respuesta al Cliente

# Actividad 2

## Responde brevemente:

* ## ¿Qué componente se encarga de recibir la petición HTTP y dirigirla al controlador?

**Rta:** El enrutador

* ## ¿Qué componente se encarga de comunicarse con la base de datos?

**Rta:** El modelo

* ## ¿Qué componente envía finalmente la respuesta HTTP al cliente?

**Rta:** El servidor

# Actividad 3

## Relaciona el tipo de petición con su código de respuesta HTTP:
| Petición | Código esperado             |
| :---     | :---                        |
| GET      | 200 (OK)                    |
| POST     | 201 (Created) o 200 (OK)    |
| DELETE   | 204 (No Content) o 200 (OK) |
| PUT      | 200 (OK) o 204 (No Content) |