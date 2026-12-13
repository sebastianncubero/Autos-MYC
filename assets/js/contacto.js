/* =====================================================
   AUTOS MYC · contacto.js
   - Automatic age calculation (visible + hidden field)
   - jQuery validation with inline Bootstrap feedback
   - Sends the data by e-mail (mailto) after validating
   ===================================================== */

$(function () {

    const $form = $("#contactForm");
    if (!$form.length) return;

    /* ---------- CALCULAR EDAD ---------- */
    function calcularEdad(valor) {
        if (!valor) return "";
        const p = valor.split("-");                                   // avoids the UTC date shift bug
        const nacimiento = new Date(+p[0], +p[1] - 1, +p[2]);
        const hoy = new Date();
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) { edad--; }
        return edad;
    }

    $("#fechaNacimiento").attr("max", new Date().toISOString().split("T")[0]);

    $("#fechaNacimiento").on("change input", function () {
        const e = calcularEdad(this.value);
        $("#edad").val(e);
        $("#edadOculta").val(e);                                      // hidden field required by the project
    });

    /* ---------- VALIDACIONES ---------- */
    const reglas = {
        nombre:  { ok: v => v.trim().split(/\s+/).filter(Boolean).length >= 2 && v.trim().length >= 5, msg: "Enter your full name (name and last name)." },
        correo:  { ok: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: "Enter a valid e-mail address." },
        fechaNacimiento: { ok: v => { const e = calcularEdad(v); return v !== "" && e >= 18 && e < 110; }, msg: "Enter a valid birth date (you must be 18 or older)." },
        ingreso: { ok: v => v !== "", msg: "Select an income range." },
        mensaje: { ok: v => v.trim().length >= 10, msg: "Write a message of at least 10 characters." }
    };

    function marcar($el, ok, msg) {
        $el.toggleClass("is-invalid", !ok).toggleClass("is-valid", ok);
        const $fb = $el.siblings(".invalid-feedback");
        if ($fb.length) $fb.text(msg);
        return ok;
    }

    function validarCampo(id) {
        const $el = $("#" + id);
        return marcar($el, reglas[id].ok($el.val() || ""), reglas[id].msg);
    }

    Object.keys(reglas).forEach(id => $("#" + id).on("blur change", () => validarCampo(id)));

    function validarGenero() {
        const ok = $("input[name='genero']:checked").length > 0;
        $("#generoError").toggle(!ok);
        return ok;
    }
    function validarGrado() {
        const ok = ($("#gradoAcademico").val() || []).length > 0;
        $("#gradoAcademico").toggleClass("is-invalid", !ok).toggleClass("is-valid", ok);
        return ok;
    }
    $("input[name='genero']").on("change", validarGenero);
    $("#gradoAcademico").on("change", validarGrado);

    /* ---------- ENVÍO ---------- */
    $form.on("submit", function (e) {
        e.preventDefault();

        let valido = true;
        Object.keys(reglas).forEach(id => { if (!validarCampo(id)) valido = false; });
        if (!validarGenero()) valido = false;
        if (!validarGrado()) valido = false;

        if (!valido) {
            $(".is-invalid").first().trigger("focus");
            return;
        }

        const datos = {
            nombre: $("#nombre").val().trim(),
            correo: $("#correo").val().trim(),
            nacimiento: $("#fechaNacimiento").val(),
            edad: $("#edadOculta").val(),
            genero: $("input[name='genero']:checked").val(),
            grado: ($("#gradoAcademico").val() || []).join(", "),
            ingreso: $("#ingreso").val(),
            mensaje: $("#mensaje").val().trim()
        };

        const cuerpo =
            "Name: " + datos.nombre + "\n" +
            "E-mail: " + datos.correo + "\n" +
            "Birth date: " + datos.nacimiento + " (age " + datos.edad + ")\n" +
            "Gender: " + datos.genero + "\n" +
            "Academic degree: " + datos.grado + "\n" +
            "Income range: " + datos.ingreso + "\n\n" +
            "Message:\n" + datos.mensaje;

        $("#formOk").removeClass("d-none").get(0).scrollIntoView({ behavior: "smooth", block: "center" });
        window.location.href = "mailto:AutosMYC@gmail.com?subject=" +
            encodeURIComponent("Website contact - " + datos.nombre) + "&body=" + encodeURIComponent(cuerpo);

        $form.get(0).reset();
        $("#edad, #edadOculta").val("");
        $form.find(".is-valid, .is-invalid").removeClass("is-valid is-invalid");
    });
});
