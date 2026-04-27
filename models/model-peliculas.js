import db from './db.js'
import { DataTypes } from 'sequelize'

const Pelicula = db.define('Pelicula', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    director: {
        type: DataTypes.STRING
    },
    año: {
        type: DataTypes.INTEGER
    },
    genero: {
        type: DataTypes.STRING
    },
    duracion: {
        type: DataTypes.INTEGER  // minutos
    }
})

export default Pelicula