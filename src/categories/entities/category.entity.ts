// src\categories\entities\category.entity.ts

import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Food {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombres!: string;

  @Column()
  description!: string;

  @Column('decimal')
  price!: number;

  @Column()
  image!: string;

  @Column({ default: true })
  isAvailable!: boolean;
  @ManyToOne(() => Category, (category) => category.foods, {
    nullable: false,
  })
  category!: Category;
}