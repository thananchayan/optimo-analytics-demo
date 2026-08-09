namespace OptimoAnalytics.Api.Exceptions;

public sealed class ApiValidationException(string message) : Exception(message);
