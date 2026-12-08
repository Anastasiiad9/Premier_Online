import { test } from "@playwright/test";
 
type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';
 
export class Logger {

    constructor(private readonly context: string) {}
 
    private log(level: LogLevel, message: string): void {

        const time = new Date().toISOString();

        const line = `[${time}] [${level}] [${this.context}] ${message}`;

        if (level === 'ERROR') {

            console.error(line);

        } else if (level === 'WARN') {

            console.warn(line);

        } else {

            console.log(line);

        }

    }
 
    debug(message: string): void {

        this.log('DEBUG', message);

    }
 
    info(message: string): void {

        this.log('INFO', message);

    }
 
    warn(message: string): void {

        this.log('WARN', message);

    }
 
    error(message: string): void {

        this.log('ERROR', message);

    }
 
    // Универсальная обёртка действия: лог + шаг в отчёте Playwright

    async step<T>(name: string, action: () => Promise<T>): Promise<T> {

     this.info(`START: ${name}`);

     try {

         const result = await test.step(name, action);

         this.info(`DONE: ${name}`);

         return result;

     } catch (e) {

         const err = e as Error;

         this.error(`FAILED: ${name}\n${err.message}`);

         throw e;

     }

 }
}