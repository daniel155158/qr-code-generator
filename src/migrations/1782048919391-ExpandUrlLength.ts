import { MigrationInterface, QueryRunner } from "typeorm";

export class ExpandUrlLength1782048919391 implements MigrationInterface {
    name = 'ExpandUrlLength1782048919391'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "qrcodes" DROP COLUMN "url"`);
        await queryRunner.query(`ALTER TABLE "qrcodes" ADD "url" character varying(2048) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "qrcodes" DROP COLUMN "url"`);
        await queryRunner.query(`ALTER TABLE "qrcodes" ADD "url" character varying(20) NOT NULL`);
    }

}
