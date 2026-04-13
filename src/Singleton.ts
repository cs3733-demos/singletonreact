export class Singleton {
    private static instance: Singleton;
    public someAttribute: string; // note this can be any other data type
    private constructor() {}

    public static getInstance(): Singleton {
        if (!Singleton.instance) {
            Singleton.instance = new Singleton();
        }
        return Singleton.instance;
    }
}