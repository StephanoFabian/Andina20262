package pe.edu.upc.demosm2.repositories;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Query;

import pe.edu.upc.demosm2.entities.Colegio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IColegioRepository extends JpaRepository<Colegio,Long> {

    @Query(value="SELECT t.id_colegio,t.nombre,t.departamento,t.provincia,t.distrito,t.comunidad,t.tipo_zona FROM colegios t WHERE (:texto = '%' OR LOWER(t.nombre) LIKE :texto ESCAPE '!' OR LOWER(t.departamento) LIKE :texto ESCAPE '!' OR LOWER(t.distrito) LIKE :texto ESCAPE '!') ORDER BY t.id_colegio LIMIT :limite OFFSET :desplazamiento",nativeQuery=true)
    java.util.List<Object[]> pagina(@Param("texto") String texto,@Param("limite") int limite,@Param("desplazamiento") int desplazamiento);
    @Query(value="SELECT COUNT(*) FROM colegios t WHERE (:texto = '%' OR LOWER(t.nombre) LIKE :texto ESCAPE '!' OR LOWER(t.departamento) LIKE :texto ESCAPE '!' OR LOWER(t.distrito) LIKE :texto ESCAPE '!')",nativeQuery=true)
    long contarPagina(@Param("texto") String texto);
    @Query(value = """
            SELECT c.nombre AS colegio,
                   c.departamento AS departamento,
                   c.tipo_zona AS tipo_zona,
                   COUNT(i.id_incidencia) AS total_incidencias,
                   SUM(CASE WHEN UPPER(i.estado) IN ('ABIERTA', 'EN_PROCESO') THEN 1 ELSE 0 END) AS pendientes,
                   SUM(CASE WHEN UPPER(i.estado) IN ('RESUELTA', 'CERRADA') THEN 1 ELSE 0 END) AS resueltas,
                   SUM(CASE WHEN UPPER(i.prioridad) IN ('ALTA', 'CRITICA') THEN 1 ELSE 0 END) AS alta_o_critica,
                   COALESCE(
                       ROUND(100.0 * SUM(CASE WHEN UPPER(i.estado) IN ('RESUELTA', 'CERRADA') THEN 1 ELSE 0 END)
                             / NULLIF(COUNT(i.id_incidencia), 0), 2),
                       0.0
                   ) AS porcentaje_resolucion,
                   MAX(i.fecha) AS ultima_incidencia
            FROM colegios c
            LEFT JOIN incidencias i ON i.id_colegio = c.id_colegio
            WHERE (:colegio = '' OR LOWER(c.nombre) LIKE LOWER(CONCAT('%', :colegio, '%')))
            GROUP BY c.id_colegio, c.nombre, c.departamento, c.tipo_zona
            ORDER BY pendientes DESC, alta_o_critica DESC, total_incidencias DESC, c.nombre
            """, nativeQuery = true)
    List<Object[]> incidenciasPorColegio(@Param("colegio") String colegio);
}
