import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({name: "tb_categoria"})
export class Categoria {

@PrimaryGeneratedColumn()
id: number

@IsNotEmpty()
@Column({length: 100, nullable: false})
nome: string

@IsNotEmpty()
@Column({length: 250, nullable: false}) 
descricao: string


@IsNotEmpty()
@Column({type: "boolean", default: true})
ativo: boolean


@IsNotEmpty()
@Column({type: "boolean", default: true})
controlado: boolean

}