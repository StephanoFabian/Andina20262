package pe.edu.upc.demosm2.controllers;

import pe.edu.upc.demosm2.dtos.PerfilAcademicoDTO;
import pe.edu.upc.demosm2.entities.PerfilAcademico;
import pe.edu.upc.demosm2.entities.Persona;
import org.springframework.security.core.Authentication;
import pe.edu.upc.demosm2.serviceinterfaces.IPerfilAcademicoService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/perfiles-academicos")
public class PerfilAcademicoController {

    @Autowired
    private IPerfilAcademicoService paS;

    @GetMapping
    public ResponseEntity<List<PerfilAcademicoDTO>> listar() {
        ModelMapper m = new ModelMapper();
        List<PerfilAcademicoDTO> lista = paS.list().stream()
                .map(this::aDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(lista);
    }

    @PostMapping("/nuevo")
    @PreAuthorize("hasAnyRole('ADMIN','ADMIN_ESCUELA','ESPECIALISTA','LOCAL')")
    public ResponseEntity<PerfilAcademicoDTO> registrar(@RequestBody PerfilAcademicoDTO dto) {
        PerfilAcademico srv = paS.insert(aEntidad(dto));
        return ResponseEntity.status(HttpStatus.CREATED).body(aDTO(srv));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> buscarPorId(@PathVariable Long id) {
        ModelMapper m = new ModelMapper();
        Optional<PerfilAcademico> x = paS.listId(id);
        if (x.isPresent()) {
            return ResponseEntity.ok(aDTO(x.get()));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Perfil académico no encontrado");
        }
    }

    @PutMapping("/actualiza")
    @PreAuthorize("hasAnyRole('ADMIN','ADMIN_ESCUELA','ESPECIALISTA','LOCAL')")
    public ResponseEntity<?> actualizar(@RequestBody PerfilAcademicoDTO dto) {
        PerfilAcademico x = aEntidad(dto);
        paS.update(x);
        return ResponseEntity.ok(aDTO(paS.listId(x.getIdPerfilAcademico()).orElse(x)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ADMIN_ESCUELA','ESPECIALISTA','LOCAL')")
    public ResponseEntity<String> eliminar(@PathVariable Long id) {
        Optional<PerfilAcademico> x = paS.listId(id);
        if (x.isPresent()) {
            paS.delete(id);
            return ResponseEntity.ok("Perfil académico eliminado correctamente");
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Perfil académico no encontrado");
        }
    }

    // Query nativo: perfiles con nota menor a la indicada (alumnos a los que apoyar)
    @GetMapping("/nota-menor/{nota}")
    public ResponseEntity<List<PerfilAcademicoDTO>> listarPerfilesConNotaMenorA(@PathVariable Double nota) {
        ModelMapper m = new ModelMapper();
        List<PerfilAcademicoDTO> lista = paS.listarPerfilesConNotaMenorA(nota).stream()
                .map(this::aDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(lista);
    }
    @GetMapping("/pagina")
    public pe.edu.upc.demosm2.dtos.PaginaDTO<pe.edu.upc.demosm2.dtos.PerfilAcademicoDTO> pagina(@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="10") int size,@RequestParam(defaultValue="") String q) {
        if(page<0 || page>10000 || size<1 || size>100 || q.length()>100) throw new IllegalArgumentException("Página: 0–10000; tamaño: 1–100; búsqueda: hasta 100 caracteres");
        String texto=q.trim().toLowerCase(java.util.Locale.ROOT).replace("!","!!").replace("%","!%").replace("_","!_")+"%";
        java.util.List<pe.edu.upc.demosm2.dtos.PerfilAcademicoDTO> respuesta=new java.util.ArrayList<>();
        for(Object[] fila:paS.pagina(texto,size,page*size)) respuesta.add(filaPagina(fila));
        return new pe.edu.upc.demosm2.dtos.PaginaDTO<>(respuesta,paS.contarPagina(texto),page,size);
    }
    private pe.edu.upc.demosm2.dtos.PerfilAcademicoDTO filaPagina(Object[] fila) {
        pe.edu.upc.demosm2.dtos.PerfilAcademicoDTO dto=new pe.edu.upc.demosm2.dtos.PerfilAcademicoDTO();
        dto.setIdPerfilAcademico((fila[0] == null ? null : ((Number)fila[0]).longValue()));
        dto.setDetallePA((fila[1] == null ? null : (String)fila[1]));
        dto.setNotasPA((fila[2] == null ? null : ((Number)fila[2]).doubleValue()));
        dto.setIdPersona((fila[3] == null ? null : ((Number)fila[3]).longValue()));
        dto.setNombrePersona((fila[4] == null || ((String)fila[4]).isBlank() ? null : (String)fila[4]));
        return dto;
    }

    // «Mi perfil»: perfiles de la persona que inició sesión (el token lleva su ID)
    @GetMapping("/mios")
    public ResponseEntity<List<PerfilAcademicoDTO>> mios(Authentication auth) {
        Long idPersona;
        try {
            idPersona = Long.valueOf(auth.getName());
        } catch (NumberFormatException e) {
            return ResponseEntity.ok(List.of());
        }
        return ResponseEntity.ok(paS.listarPorPersona(idPersona).stream().map(this::aDTO).collect(Collectors.toList()));
    }

    // Perfiles de una persona (para gestión)
    @GetMapping("/persona/{idPersona}")
    @PreAuthorize("hasAnyRole('ADMIN','ADMIN_ESCUELA','ESPECIALISTA','LOCAL','DOCENTE')")
    public ResponseEntity<List<PerfilAcademicoDTO>> porPersona(@PathVariable Long idPersona) {
        return ResponseEntity.ok(paS.listarPorPersona(idPersona).stream().map(this::aDTO).collect(Collectors.toList()));
    }

    private PerfilAcademicoDTO aDTO(PerfilAcademico x) {
        PerfilAcademicoDTO dto = new PerfilAcademicoDTO();
        dto.setIdPerfilAcademico(x.getIdPerfilAcademico());
        dto.setDetallePA(x.getDetallePA());
        dto.setNotasPA(x.getNotasPA());
        if (x.getPersona() != null) {
            dto.setIdPersona(x.getPersona().getIdPersona());
            String nombre = ((x.getPersona().getNombresPersona() == null ? "" : x.getPersona().getNombresPersona()) + " "
                    + (x.getPersona().getApellidosPersona() == null ? "" : x.getPersona().getApellidosPersona())).trim();
            dto.setNombrePersona(nombre.isEmpty() ? null : nombre);
        }
        return dto;
    }

    private PerfilAcademico aEntidad(PerfilAcademicoDTO dto) {
        PerfilAcademico x = new PerfilAcademico();
        x.setIdPerfilAcademico(dto.getIdPerfilAcademico());
        x.setDetallePA(dto.getDetallePA());
        x.setNotasPA(dto.getNotasPA());
        if (dto.getIdPersona() != null) {
            Persona p = new Persona();
            p.setIdPersona(dto.getIdPersona());
            x.setPersona(p);
        }
        return x;
    }
}
