import dotenv from 'dotenv';

dotenv.config();

interface Config {
    port: number;
    nodeEnv: string;
    databaseUrl: string;
    jwtSecret: string;
    jwtExpiresIn: string;
    frontendUrl: string;
}

const getConfig = (): Config => {
    const requiredEnvVars = [
        'DATABASE_URL',
        'JWT_SECRET',
    ];

    const missing = requiredEnvVars.filter(
        (envVar) => !process.env[envVar]
    );

    if (missing.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missing.join(', ')}`
        );
    }

    return {
        port: parseInt(process.env.PORT || '4000', 10),
        nodeEnv: process.env.NODE_ENV || 'development',
        databaseUrl: process.env.DATABASE_URL!,
        jwtSecret: process.env.JWT_SECRET!,
        jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
        frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
    };
};

export const config = getConfig();
