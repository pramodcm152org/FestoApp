using Microsoft.EntityFrameworkCore;
using TestFullStack.Models;

namespace TestFullStack.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Course> Courses => Set<Course>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Course>().HasData(
            new Course
            {
                Id = 1,
                Title = "Complete Web Development Bootcamp",
                Description = "Learn HTML, CSS, JavaScript, React, Node.js and more. Build real-world projects from scratch and become a full-stack developer.",
                Instructor = "Sarah Johnson",
                Category = "Web Development",
                Level = "Beginner",
                DurationHours = 65,
                Price = 89.99m,
                EnrolledCount = 24381,
                Rating = 4.8,
                ImageUrl = "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&q=80",
                IsPublished = true,
                CreatedAt = new DateTime(2024, 1, 15, 0, 0, 0, DateTimeKind.Utc),
                UpdatedAt = new DateTime(2024, 3, 10, 0, 0, 0, DateTimeKind.Utc)
            },
            new Course
            {
                Id = 2,
                Title = "Machine Learning A-Z",
                Description = "Master machine learning algorithms, data preprocessing, model evaluation and deployment. Hands-on Python projects included.",
                Instructor = "Dr. James Patel",
                Category = "Data Science",
                Level = "Intermediate",
                DurationHours = 44,
                Price = 94.99m,
                EnrolledCount = 18742,
                Rating = 4.7,
                ImageUrl = "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
                IsPublished = true,
                CreatedAt = new DateTime(2024, 2, 1, 0, 0, 0, DateTimeKind.Utc),
                UpdatedAt = new DateTime(2024, 4, 5, 0, 0, 0, DateTimeKind.Utc)
            },
            new Course
            {
                Id = 3,
                Title = "UI/UX Design Masterclass",
                Description = "Learn Figma, user research, wireframing, prototyping, and design systems. Build a professional design portfolio.",
                Instructor = "Emily Chen",
                Category = "Design",
                Level = "Beginner",
                DurationHours = 32,
                Price = 74.99m,
                EnrolledCount = 12560,
                Rating = 4.9,
                ImageUrl = "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
                IsPublished = true,
                CreatedAt = new DateTime(2024, 1, 28, 0, 0, 0, DateTimeKind.Utc),
                UpdatedAt = new DateTime(2024, 3, 20, 0, 0, 0, DateTimeKind.Utc)
            },
            new Course
            {
                Id = 4,
                Title = "AWS Solutions Architect",
                Description = "Prepare for the AWS Solutions Architect exam. Covers EC2, S3, VPC, IAM, RDS, Lambda and all major AWS services.",
                Instructor = "Michael Torres",
                Category = "Cloud Computing",
                Level = "Advanced",
                DurationHours = 50,
                Price = 109.99m,
                EnrolledCount = 9831,
                Rating = 4.6,
                ImageUrl = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
                IsPublished = true,
                CreatedAt = new DateTime(2024, 3, 5, 0, 0, 0, DateTimeKind.Utc),
                UpdatedAt = new DateTime(2024, 4, 12, 0, 0, 0, DateTimeKind.Utc)
            },
            new Course
            {
                Id = 5,
                Title = "iOS Development with Swift",
                Description = "Build real iOS apps from scratch using Swift and SwiftUI. Deploy to App Store and master Xcode.",
                Instructor = "Rachel Kim",
                Category = "Mobile Development",
                Level = "Intermediate",
                DurationHours = 38,
                Price = 84.99m,
                EnrolledCount = 7234,
                Rating = 4.5,
                ImageUrl = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
                IsPublished = true,
                CreatedAt = new DateTime(2024, 2, 14, 0, 0, 0, DateTimeKind.Utc),
                UpdatedAt = new DateTime(2024, 4, 1, 0, 0, 0, DateTimeKind.Utc)
            },
            new Course
            {
                Id = 6,
                Title = "Cybersecurity Fundamentals",
                Description = "Learn ethical hacking, penetration testing, network security and cryptography. Prepare for CompTIA Security+.",
                Instructor = "Alex Morgan",
                Category = "Cybersecurity",
                Level = "Intermediate",
                DurationHours = 42,
                Price = 99.99m,
                EnrolledCount = 5610,
                Rating = 4.7,
                ImageUrl = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80",
                IsPublished = false,
                CreatedAt = new DateTime(2024, 4, 2, 0, 0, 0, DateTimeKind.Utc),
                UpdatedAt = new DateTime(2024, 4, 18, 0, 0, 0, DateTimeKind.Utc)
            }
        );
    }
}
