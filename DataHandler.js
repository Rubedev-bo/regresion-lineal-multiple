class DataHandler {
    constructor() {
        this.dataset = [];
        this.originalRows = 0;
        this.cleanedRows = 0;
        this.removedRows = 0;
    }

    async loadFile(file) {
        return new Promise((resolve, reject) => {
            Papa.parse(file, {
                header: true,
                dynamicTyping: true,
                complete: (results) => {
                    this.originalRows = results.data.length;
                    this.cleanData(results.data);
                    resolve({
                        data: this.dataset,
                        stats: {
                            originalRows: this.originalRows,
                            cleanedRows: this.cleanedRows,
                            removedRows: this.removedRows
                        }
                    });
                },
                error: (error) => reject(error)
            });
        });
    }

    cleanData(data) {
        this.dataset = data.filter(row => {
            return Object.values(row).every(v => v !== null && v !== "" && !isNaN(v));
        });
        this.cleanedRows = this.dataset.length;
        this.removedRows = this.originalRows - this.cleanedRows;
    }

    getVariables(yName, xNames) {
        // Validar que todas las variables existan
        const allVars = [yName, ...xNames];
        for (const varName of allVars) {
            if (!this.dataset[0].hasOwnProperty(varName)) {
                throw new Error(`Variable no encontrada: ${varName}`);
            }
        }

        // Convertir y validar los datos
        const y = this.dataset.map(row => {
            const val = parseFloat(row[yName]);
            if (isNaN(val)) throw new Error(`Valor no numérico en ${yName}: ${row[yName]}`);
            return [val];
        });

        const X = this.dataset.map(row => {
            const xVals = xNames.map(k => {
                const val = parseFloat(row[k]);
                if (isNaN(val)) throw new Error(`Valor no numérico en ${k}: ${row[k]}`);
                return val;
            });
            return [1, ...xVals]; // Añadir el intercepto
        });

        console.log("Variables procesadas:", {
            y: y.slice(0, 5),
            X: X.slice(0, 5),
            yName,
            xNames
        });

        return { X, y };
    }

    getColumnNames() {
        return Object.keys(this.dataset[0] || {});
    }
}