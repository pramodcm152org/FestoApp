using Microsoft.AspNetCore.Mvc; // Imports ASP.NET Core MVC types like ControllerBase and ActionResult
using Microsoft.EntityFrameworkCore; // Imports EF Core async query methods like ToListAsync
using TestFullStack.Data; // Imports the application's database context
using TestFullStack.DTOs; // Imports DTO classes used for API responses and requests
using TestFullStack.Models; // Imports the Course entity model

namespace TestFullStack.Controllers; // Declares the namespace for this controller

[ApiController] // Tells ASP.NET Core this is a Web API controller with automatic model validation behavior
[Route("api/[controller]")] // Sets the route to api/courses because the controller name is CoursesController
public class CoursesController : ControllerBase // Defines the API controller class
{
    private readonly AppDbContext _db; // Holds the database context instance for database access

    public CoursesController(AppDbContext db) // Constructor injects AppDbContext through dependency injection
    {
        _db = db; // Stores the injected database context in the private field
    }

    // GET /api/courses
    [HttpGet] // Maps this method to HTTP GET requests
    public async Task<ActionResult<IEnumerable<CourseDto>>> GetAll( // Returns a list of course DTOs wrapped in an ActionResult
        [FromQuery] string? category, // Reads optional category from the query string
        [FromQuery] string? level, // Reads optional level from the query string
        [FromQuery] string? q, // Reads optional search text from the query string
        [FromQuery] bool? published, // Reads optional published filter from the query string
        [FromQuery] string? sortBy = "createdAt", // Reads optional sort field, defaults to createdAt
        [FromQuery] string? sortDir = "desc", // Reads optional sort direction, defaults to desc
        [FromQuery] int page = 1, // Page number (1-based)
        [FromQuery] int size = 4) // Page size (default 4)
    {
        try // Starts exception handling so unexpected errors can return 500
        {
            var validSortBy = new[] { "title", "price", "rating", "enrolled", "createdat" }; // Defines allowed sort fields
            var validSortDir = new[] { "asc", "desc" }; // Defines allowed sort directions

            if (!string.IsNullOrWhiteSpace(sortBy) && !validSortBy.Contains(sortBy.ToLower())) // Checks whether sortBy is valid
                return BadRequest(new { message = "Invalid sortBy parameter." }); // Returns 400 when sortBy is wrong

            if (!string.IsNullOrWhiteSpace(sortDir) && !validSortDir.Contains(sortDir.ToLower())) // Checks whether sortDir is valid
                return BadRequest(new { message = "Invalid sortDir parameter." }); // Returns 400 when sortDir is wrong

            var query = _db.Courses.AsQueryable(); // Starts building the database query

            if (!string.IsNullOrWhiteSpace(category)) // Checks if category filter was provided
                query = query.Where(c => c.Category == category); // Filters by category

            if (!string.IsNullOrWhiteSpace(level)) // Checks if level filter was provided
                query = query.Where(c => c.Level == level); // Filters by level

            if (published.HasValue) // Checks if published filter was provided
                query = query.Where(c => c.IsPublished == published.Value); // Filters by published status

            if (!string.IsNullOrWhiteSpace(q)) // Checks if search text was provided
            {
                var s = q.ToLower(); // Normalizes search text to lowercase
                query = query.Where(c => // Filters by title, instructor, or description containing the search text
                    c.Title.ToLower().Contains(s) || // Matches title
                    c.Instructor.ToLower().Contains(s) || // Matches instructor
                    c.Description.ToLower().Contains(s)); // Matches description
            }

            query = (sortBy?.ToLower(), sortDir?.ToLower()) switch // Chooses the sort order based on query values
            {
                ("title", "asc") => query.OrderBy(c => c.Title), // Sorts title ascending
                ("title", _) => query.OrderByDescending(c => c.Title), // Sorts title descending
                ("price", "asc") => query.OrderBy(c => c.Price), // Sorts price ascending
                ("price", _) => query.OrderByDescending(c => c.Price), // Sorts price descending
                ("rating", "asc") => query.OrderBy(c => c.Rating), // Sorts rating ascending
                ("rating", _) => query.OrderByDescending(c => c.Rating), // Sorts rating descending
                ("enrolled", "asc") => query.OrderBy(c => c.EnrolledCount), // Sorts enrolled count ascending
                ("enrolled", _) => query.OrderByDescending(c => c.EnrolledCount), // Sorts enrolled count descending
                ("createdat", "asc") => query.OrderBy(c => c.CreatedAt), // Sorts created date ascending
                _ => query.OrderByDescending(c => c.CreatedAt) // Default sort: created date descending
            };
            var total = await query.CountAsync(); // total matching records before paging
            Response.Headers.Append("X-Total-Count", total.ToString()); // optional header for UI

            // normalize paging
            if (page < 1) page = 1;
            if (size < 1) size = 4;

            var pagedQuery = query.Skip((page - 1) * size).Take(size);

            var courses = await pagedQuery.ToListAsync(); // Executes the query and loads results into memory
            return Ok(courses.Select(ToDto)); // Returns 200 OK with the mapped DTO list
        }
        catch (Exception) // Catches unexpected errors
        {
            return StatusCode(500, new { message = "An unexpected error occurred." }); // Returns 500 for server errors
        }
    }

    // GET /api/courses/categories
    [HttpGet("categories")]
    public async Task<ActionResult<IEnumerable<string>>> GetCategories() // Returns all categories
    {
        try // Adds error handling
        {
            var cats = await _db.Courses // Starts querying courses
                .Select(c => c.Category) // Selects category values
                .Distinct() // Removes duplicates
                .OrderBy(c => c) // Sorts alphabetically
                .ToListAsync(); // Executes query

            return Ok(cats); // Returns 200 OK with category list
        }
        catch (Exception) // Handles unexpected errors
        {
            return StatusCode(500, new { message = "An unexpected error occurred." }); // Returns 500 on failure
        }
    }

    // GET /api/courses/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<CourseDto>> GetById(int id) // Returns one course by id
    {
        try // Adds error handling
        {
            var course = await _db.Courses.FindAsync(id); // Finds a course by primary key
            if (course is null) return NotFound(); // Returns 404 if not found
            return Ok(ToDto(course)); // Returns 200 with the course DTO
        }
        catch (Exception) // Handles unexpected errors
        {
            return StatusCode(500, new { message = "An unexpected error occurred." }); // Returns 500 on failure
        }
    }

    // POST /api/courses
    [HttpPost]
    public async Task<ActionResult<CourseDto>> Create(CreateCourseDto dto) // Creates a new course
    {
        try // Adds error handling
        {
            var course = new Course // Builds a new Course entity from the DTO
            {
                Title = dto.Title, // Assigns title
                Description = dto.Description, // Assigns description
                Instructor = dto.Instructor, // Assigns instructor
                Category = dto.Category, // Assigns category
                Level = dto.Level, // Assigns level
                DurationHours = dto.DurationHours, // Assigns duration
                Price = dto.Price, // Assigns price
                ImageUrl = dto.ImageUrl, // Assigns image URL
                IsPublished = dto.IsPublished, // Assigns published flag
                EnrolledCount = 0, // Initializes enrolled count
                Rating = 0.0, // Initializes rating
                CreatedAt = DateTime.UtcNow, // Sets creation time
                UpdatedAt = DateTime.UtcNow // Sets update time
            };

            _db.Courses.Add(course); // Adds the new course to the DbContext
            await _db.SaveChangesAsync(); // Saves changes to the database
            return CreatedAtAction(nameof(GetById), new { id = course.Id }, ToDto(course)); // Returns 201 Created
        }
        catch (Exception) // Handles unexpected errors
        {
            return StatusCode(500, new { message = "An unexpected error occurred." }); // Returns 500 on failure
        }
    }

    // PUT /api/courses/{id}
    [HttpPut("{id}")]
    public async Task<ActionResult<CourseDto>> Update(int id, UpdateCourseDto dto) // Updates an existing course
    {
        try // Adds error handling
        {
            var course = await _db.Courses.FindAsync(id); // Finds the course to update
            if (course is null) return NotFound(); // Returns 404 if course does not exist

            course.Title = dto.Title; // Updates title
            course.Description = dto.Description; // Updates description
            course.Instructor = dto.Instructor; // Updates instructor
            course.Category = dto.Category; // Updates category
            course.Level = dto.Level; // Updates level
            course.DurationHours = dto.DurationHours; // Updates duration
            course.Price = dto.Price; // Updates price
            course.ImageUrl = dto.ImageUrl; // Updates image URL
            course.IsPublished = dto.IsPublished; // Updates published flag
            course.UpdatedAt = DateTime.UtcNow; // Updates modified timestamp

            await _db.SaveChangesAsync(); // Saves the changes
            return Ok(ToDto(course)); // Returns 200 OK with updated data
        }
        catch (Exception) // Handles unexpected errors
        {
            return StatusCode(500, new { message = "An unexpected error occurred." }); // Returns 500 on failure
        }
    }

    // DELETE /api/courses/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id) // Deletes a course by id
    {
        try // Adds error handling
        {
            var course = await _db.Courses.FindAsync(id); // Finds the course to delete
            if (course is null) return NotFound(); // Returns 404 if not found

            _db.Courses.Remove(course); // Marks the course for deletion
            await _db.SaveChangesAsync(); // Saves deletion to the database
            return NoContent(); // Returns 204 No Content
        }
        catch (Exception) // Handles unexpected errors
        {
            return StatusCode(500, new { message = "An unexpected error occurred." }); // Returns 500 on failure
        }
    }

    private static CourseDto ToDto(Course c) => new() // Converts a Course entity into a CourseDto
    {
        Id = c.Id, // Copies id
        Title = c.Title, // Copies title
        Description = c.Description, // Copies description
        Instructor = c.Instructor, // Copies instructor
        Category = c.Category, // Copies category
        Level = c.Level, // Copies level
        DurationHours = c.DurationHours, // Copies duration
        Price = c.Price, // Copies price
        EnrolledCount = c.EnrolledCount, // Copies enrolled count
        Rating = c.Rating, // Copies rating
        ImageUrl = c.ImageUrl, // Copies image URL
        IsPublished = c.IsPublished, // Copies published flag
        CreatedAt = c.CreatedAt, // Copies creation timestamp
        UpdatedAt = c.UpdatedAt // Copies update timestamp
    };
}