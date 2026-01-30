const { createApp } = Vue;
createApp({
    data() {
        return {
            productos: [],
            nuevoNombre: '',
            nuevoPrecio: null,
            nuevaCantidad: null
        }
    },
    methods: {
        agregar() {
            if (this.nuevoNombre && this.nuevoPrecio > 0 && this.nuevaCantidad > 0) {
                this.productos.push({
                    nombre: this.nuevoNombre,
                    precio: this.nuevoPrecio,
                    cantidad: this.nuevaCantidad
                });
                this.nuevoNombre = '';
                this.nuevoPrecio = null;
                this.nuevaCantidad = null;
            } else {
                alert("Llena los campos correctamente");
            }
        }
    },
    computed: {
        totalUnidades() {
            return this.productos.reduce((suma, producto) => suma + producto.cantidad, 0);
        },
        subtotalGeneral() {
            return this.productos.reduce((suma, producto) => suma + (producto.precio * producto.cantidad), 0);
        },
        ivaGeneral() {  
            return this.subtotalGeneral * 0.16;
        },
        totalGeneral() {
            return this.subtotalGeneral + this.ivaGeneral;
        }
    }
}).mount('#app');