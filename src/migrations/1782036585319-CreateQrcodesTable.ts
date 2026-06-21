import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateQrcodesTable1782036585319 implements MigrationInterface {
  name = 'CreateQrcodesTable1782036585319';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "qrcodes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "url" character varying(20) NOT NULL, "shortCode" character varying(8) NOT NULL, "qrImage" text NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_ac13c4c376329ca30ae636d2542" UNIQUE ("shortCode"), CONSTRAINT "PK_c76b194b1f69e99e2b3f30b2c89" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "qrcodes"`);
  }
}
