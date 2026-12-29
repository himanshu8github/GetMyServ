import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateSchema1798522768030 implements MigrationInterface {
    name = 'UpdateSchema1798522768030'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`requests\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`title\` varchar(150) NOT NULL, \`category\` varchar(40) NOT NULL, \`budget\` decimal(10,2) NOT NULL, \`city\` varchar(100) NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`quotes\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`providerName\` varchar(120) NOT NULL, \`amount\` decimal(10,2) NOT NULL, \`message\` text NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`requestId\` int UNSIGNED NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`quotes\` ADD CONSTRAINT \`FK_94b283a74da5d28a700add75f09\` FOREIGN KEY (\`requestId\`) REFERENCES \`requests\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`quotes\` DROP FOREIGN KEY \`FK_94b283a74da5d28a700add75f09\``);
        await queryRunner.query(`DROP TABLE \`quotes\``);
        await queryRunner.query(`DROP TABLE \`requests\``);
    }

}
