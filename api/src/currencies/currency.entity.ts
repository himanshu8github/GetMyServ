import { Column, Entity, PrimaryColumn } from "typeorm";
import type { CurrencyCode } from "./currency-code.js";

@Entity({ name: "currencies" })
export class CurrencyEntity {
  @PrimaryColumn({ type: "char", length: 3 })
  code!: CurrencyCode;

  @Column({ type: "varchar", length: 50 })
  name!: string;

  @Column({ type: "varchar", length: 8 })
  symbol!: string;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;
}
