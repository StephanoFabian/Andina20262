package pe.edu.upc.demosm2.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import pe.edu.upc.demosm2.dtos.HorarioDTO;
import pe.edu.upc.demosm2.entities.Asignacion;
import pe.edu.upc.demosm2.entities.Aula;
import pe.edu.upc.demosm2.entities.Horario;
import pe.edu.upc.demosm2.repositories.IHorarioRepository;
import pe.edu.upc.demosm2.serviceinterfaces.AulaServiceInterface;
import pe.edu.upc.demosm2.serviceinterfaces.IHorarioService;

import java.time.LocalTime;
import java.util.*;

/**
 * Rutas /horario que usa el front de Horarios (shorario.ts, HorarioListDTO / HorarioInsertDTO).
 * Trabaja sobre la misma tabla «horarios» y el mismo servicio que /api/horarios
 * (incluida la validación de cruces): solo adapta el formato.
 *  - diaSemana viaja como texto («Lunes»…«Domingo», o «1»…«7») y se guarda como 1..7.
 *  - id_horario en vez de idHorario; PUT con el id en el cuerpo.
 *  - la lista agrega nombreCurso, nombreAula y nombrePersona.
 */
@RestController
@RequestMapping("/horario")
public class HorarioVistaController {
    private static final String[] DIAS = {"Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"};

    private final IHorarioService service;
    private final IHorarioRepository repo;
    private final AulaServiceInterface aulaService;

    public HorarioVistaController(IHorarioService service, IHorarioRepository repo, AulaServiceInterface aulaService) {
        this.service = service;
        this.repo = repo;
        this.aulaService = aulaService;
    }

    @GetMapping
    public List<Map<String, Object>> listar() {
        return repo.findAll().stream()
                .sorted(Comparator.comparing(Horario::getIdHorario))
                .map(this::aVista).toList();
    }

    @GetMapping("/{id}")
    public Map<String, Object> buscar(@PathVariable Long id) {
        return aVista(repo.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe Horario: " + id)));
    }

    // Horario de una persona (docente asignado), ordenado por día y hora
    @GetMapping("/individual/{idPersona}")
    public List<Map<String, Object>> individual(@PathVariable Long idPersona) {
        return repo.findAll().stream()
                .filter(h -> h.getAsignacion() != null && h.getAsignacion().getPersona() != null
                        && idPersona.equals(h.getAsignacion().getPersona().getIdPersona()))
                .sorted(Comparator.comparing(Horario::getDiaSemana).thenComparing(Horario::getHoraInicio))
                .map(this::aVista).toList();
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','ADMIN_ESCUELA','ESPECIALISTA','LOCAL')")
    public ResponseEntity<Map<String, Object>> insertar(@RequestBody Map<String, Object> cuerpo) {
        HorarioDTO creado = service.guardar(null, aDTO(cuerpo));
        return ResponseEntity.status(HttpStatus.CREATED).body(buscar(creado.getIdHorario()));
    }

    @PutMapping
    @PreAuthorize("hasAnyRole('ADMIN','ADMIN_ESCUELA','ESPECIALISTA','LOCAL')")
    public Map<String, Object> actualizar(@RequestBody Map<String, Object> cuerpo) {
        Long id = numero(cuerpo.get("id_horario"));
        if (id == null || id <= 0) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "id_horario es obligatorio");
        service.guardar(id, aDTO(cuerpo));
        return buscar(id);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ADMIN_ESCUELA','ESPECIALISTA','LOCAL')")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    private HorarioDTO aDTO(Map<String, Object> c) {
        HorarioDTO dto = new HorarioDTO();
        dto.setDiaSemana(dia(c.get("diaSemana")));
        dto.setHoraInicio(hora(c.get("horaInicio"), "horaInicio"));
        dto.setHoraFin(hora(c.get("horaFin"), "horaFin"));
        Long idAsignacion = numero(c.get("idAsignacion"));
        if (idAsignacion == null || idAsignacion <= 0) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Indique la asignación");
        dto.setIdAsignacion(idAsignacion);
        return dto;
    }

    private Map<String, Object> aVista(Horario h) {
        Map<String, Object> m = new LinkedHashMap<>();
        Asignacion a = h.getAsignacion();
        m.put("id_horario", h.getIdHorario());
        m.put("diaSemana", h.getDiaSemana() != null && h.getDiaSemana() >= 1 && h.getDiaSemana() <= 7 ? DIAS[h.getDiaSemana() - 1] : "");
        m.put("horaInicio", h.getHoraInicio() == null ? "" : h.getHoraInicio().toString());
        m.put("horaFin", h.getHoraFin() == null ? "" : h.getHoraFin().toString());
        m.put("idAsignacion", a == null ? null : a.getId_asignacion());
        m.put("nombreCurso", a == null || a.getCurso() == null ? "" : a.getCurso().getNombre_curso());
        m.put("nombreAula", nombreAula(a));
        m.put("nombrePersona", a == null || a.getPersona() == null ? ""
                : (a.getPersona().getNombresPersona() + " " + a.getPersona().getApellidosPersona()).trim());
        return m;
    }

    private String nombreAula(Asignacion a) {
        if (a == null || a.getAula() == null || a.getAula().getIdAula() == null) return a == null || a.getId_aula() == null ? "" : a.getId_aula();
        Optional<Aula> aula = aulaService.listId(a.getAula().getIdAula());
        return aula.map(x -> x.getNombre() + (x.getSeccion() == null || x.getSeccion().isBlank() ? "" : " " + x.getSeccion()))
                .orElse("Aula " + a.getAula().getIdAula());
    }

    private static Integer dia(Object valor) {
        String t = valor == null ? "" : valor.toString().trim();
        if (t.matches("[1-7]")) return Integer.valueOf(t);
        String n = java.text.Normalizer.normalize(t, java.text.Normalizer.Form.NFD).replaceAll("\\p{M}", "").toLowerCase(Locale.ROOT);
        for (int i = 0; i < DIAS.length; i++) {
            String d = java.text.Normalizer.normalize(DIAS[i], java.text.Normalizer.Form.NFD).replaceAll("\\p{M}", "").toLowerCase(Locale.ROOT);
            if (d.equals(n)) return i + 1;
        }
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Día no válido: use Lunes…Domingo");
    }

    private static LocalTime hora(Object valor, String campo) {
        try {
            String t = valor == null ? "" : valor.toString().trim();
            return LocalTime.parse(t.length() == 5 ? t + ":00" : t);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, campo + " debe tener formato HH:mm");
        }
    }

    private static Long numero(Object valor) {
        if (valor == null || valor.toString().isBlank()) return null;
        try { return Long.valueOf(valor.toString().trim()); } catch (NumberFormatException e) { return null; }
    }
}
