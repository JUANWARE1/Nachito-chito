import { Injectable } from '@nestjs/common';
import axios from 'axios';
import db from './database';
import { normalizeApplication, normalizeService } from './normalize';

@Injectable()
export class AppService {
  getHealth() {
    return {
      ok: true,
      message: 'API funcionando',
    };
  }

 async getFirstNormalizedMockRecord() {
  const response = await axios.post(
    `${process.env.MOCK_API_URL}/mock/sync`,
    {
      source: 'nachito-chito',
      entity: 'customer-applications',
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.MOCK_API_TOKEN}`,
      },
    },
  );

  const rawData = Array.isArray(response.data)
    ? response.data
    : Array.isArray(response.data?.data)
      ? response.data.data
      : Array.isArray(response.data?.records)
        ? response.data.records
        : [];

  const item = rawData[0] || {};

  return {
    raw_intendedService: item['intendedService'],
    normalized_direct: normalizeService(item['intendedService']),
    normalized_record: normalizeApplication(item),
  };
}


  getLogs() {
    return db
      .prepare(
        `
        SELECT * FROM sync_logs
        ORDER BY id DESC
      `,
      )
      .all();
  }

  getApplications() {
    return db
      .prepare(
        `
        SELECT * FROM applications
        ORDER BY id DESC
      `,
      )
      .all();
  }

  async runSync() {
    const startedAt = Date.now();
    const executedAt = new Date().toISOString();

    try {
      const response = await axios.post(
        `${process.env.MOCK_API_URL}/mock/sync`,
        {
          source: 'nachito-chito',
          entity: 'customer-applications',
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.MOCK_API_TOKEN}`,
          },
        },
      );

      const rawData = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.data)
          ? response.data.data
          : Array.isArray(response.data?.records)
            ? response.data.records
            : [];
     
      const normalizedRecords = rawData.map(normalizeApplication);

      const insertApp = db.prepare(`
        INSERT INTO applications (
          external_id,
          full_name,
          email,
          phone,
          service_interest,
          normalized_service,
          created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `);

      const insertMany = db.transaction((records: any[]) => {
         db.prepare(`DELETE FROM applications`).run();
         
        for (const record of records) {
          insertApp.run(
            record.external_id,
            record.full_name,
            record.email,
            record.phone,
            record.service_interest,
            record.normalized_service,
            executedAt,
          );
        }
      });

      insertMany(normalizedRecords);

      const durationMs = Date.now() - startedAt;

      db.prepare(`
        INSERT INTO sync_logs (
          executed_at,
          status,
          duration_ms,
          records_count,
          message,
          event_ref
        ) VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        executedAt,
        'success',
        durationMs,
        normalizedRecords.length,
        'Sincronización completada correctamente',
        'manual-sync',
      );

      return {
        success: true,
        executed_at: executedAt,
        duration_ms: durationMs,
        records_count: normalizedRecords.length,
        message: 'Sincronización completada correctamente',
      };
    } catch (error: any) {
      const durationMs = Date.now() - startedAt;
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Error durante la sincronización';

      db.prepare(`
        INSERT INTO sync_logs (
          executed_at,
          status,
          duration_ms,
          records_count,
          message,
          event_ref
        ) VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        executedAt,
        'error',
        durationMs,
        0,
        message,
        'manual-sync',
      );

      return {
        success: false,
        message,
      };
    }
  }
}