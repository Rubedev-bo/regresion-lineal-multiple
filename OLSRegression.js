class OLSRegression {
    constructor() {
        this.beta = null;
        this.X = null;
        this.y = null;
        this.yHat = null;
        this.residuals = null;
        this.n = 0;
        this.k = 0;
        this.RSS = 0;
        this.TSS = 0;
        this.R2 = 0;
        this.R2Adj = 0;
        this.sigma2 = 0;
        this.standardErrors = null;
        this.tStats = null;
        this.pValues = null;
        this.confidenceIntervals = null;
    }

    fit(X, y) {
        try {
            this.X = X;
            this.y = y;
            this.n = X.length;
            this.k = X[0].length - 1; // -1 porque la primera columna es el intercepto

            // Convertir datos a matrices numéricas y manejar valores no numéricos
            const numX = X.map(row => row.map(val => {
                const num = Number(val);
                if (isNaN(num)) throw new Error(`Valor no numérico encontrado: ${val}`);
                return num;
            }));
            const numY = y.map(row => {
                const num = Number(row[0]);
                if (isNaN(num)) throw new Error(`Valor no numérico encontrado en y: ${row[0]}`);
                return [num];
            });

            // Calcular β = (X'X)^(-1)X'y
            const XT = math.transpose(numX);
            const XTX = math.multiply(XT, numX);
            const XTXInv = math.inv(XTX);
            const XTy = math.multiply(XT, numY);
            this.beta = math.multiply(XTXInv, XTy);

            console.log("Beta calculado:", this.beta);

            // Calcular valores ajustados ŷ = Xβ
            this.yHat = math.multiply(numX, this.beta);

            // Calcular residuos e = y - ŷ
            this.residuals = math.subtract(numY, this.yHat);

            // Calcular RSS = e'e
            this.RSS = math.sum(math.multiply(math.transpose(this.residuals), this.residuals));

            // Calcular TSS
            const yArray = numY.map(row => row[0]);
            const yMean = math.mean(yArray);
            this.TSS = math.sum(yArray.map(yi => Math.pow(yi - yMean, 2)));

            // Calcular R² y R² ajustado
            this.R2 = 1 - (this.RSS / this.TSS);
            this.R2Adj = 1 - ((1 - this.R2) * (this.n - 1) / (this.n - this.k - 1));

            // Calcular σ²
            this.sigma2 = this.RSS / (this.n - this.k - 1);

            // Calcular errores estándar
            const varMatrix = math.multiply(this.sigma2, XTXInv);
            const diag = math.diag(varMatrix);
            this.standardErrors = diag.map(x => Math.sqrt(x));

            // Calcular estadísticos t
            this.tStats = this.beta.map((b, i) => b[0] / this.standardErrors[i]);

            // Calcular p-valores
            this.pValues = this.tStats.map(t => {
                const tDist = new jStat.studentt(this.n - this.k - 1);
                return 2 * (1 - tDist.cdf(Math.abs(t)));
            });

            // Calcular intervalos de confianza al 95%
            const tCritical = jStat.studentt.inv(0.975, this.n - this.k - 1);
            this.confidenceIntervals = this.beta.map((b, i) => {
                const se = this.standardErrors[i];
                return {
                    lower: b[0] - tCritical * se,
                    upper: b[0] + tCritical * se
                };
            });

            return this;
        } catch (error) {
            console.error("Error en fit():", error);
            throw error;
        }
    }

    getResults() {
        try {
            // Procesar y validar valores
            const processValue = (value) => {
                if (Array.isArray(value)) {
                    value = value[0];
                }
                const num = Number(value);
                return isNaN(num) || !isFinite(num) ? 0 : num;
            };

            // Asegurarse de que beta sea un array
            const betaArray = Array.isArray(this.beta) ? this.beta : [this.beta];

            return {
                coefficients: betaArray.map((b, i) => {
                    const beta = processValue(b);
                    const se = this.standardErrors ? processValue(this.standardErrors[i]) : 0;
                    const t = this.tStats ? processValue(this.tStats[i]) : 0;
                    const p = this.pValues ? processValue(this.pValues[i]) : 1;
                    const ci_low = this.confidenceIntervals ? processValue(this.confidenceIntervals[i].lower) : 0;
                    const ci_high = this.confidenceIntervals ? processValue(this.confidenceIntervals[i].upper) : 0;

                    return {
                        beta,
                        se,
                        t,
                        p,
                        ci_low,
                        ci_high,
                        significant: p < 0.05
                    };
                }),
                summary: {
                    n: this.n || 0,
                    k: this.k || 0,
                    RSS: isFinite(this.RSS) ? this.RSS : 0,
                    sigma2: isFinite(this.sigma2) ? this.sigma2 : 0,
                    R2: isFinite(this.R2) ? this.R2 : 0,
                    R2Adj: isFinite(this.R2Adj) ? this.R2Adj : 0
                },
                fitted: this.yHat,
                residuals: this.residuals,
                y: this.y
            };
        } catch (error) {
            console.error("Error al obtener resultados:", error);
            return {
                coefficients: [],
                summary: {
                    n: 0,
                    k: 0,
                    RSS: 0,
                    sigma2: 0,
                    R2: 0,
                    R2Adj: 0
                },
                fitted: [],
                residuals: [],
                y: []
            };
        }
    }
}